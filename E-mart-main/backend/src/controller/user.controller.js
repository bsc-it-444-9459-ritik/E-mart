// user.controller.js
import { User } from "../model/user.model.js";
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { ENV } from "../config/env.js";
import cloudinary from "../config/cloudinary.js";
import crypto from "crypto";
import { hasRealEmailConfig, sendEmail } from "../utils/sendEmail.js";

const isAdminEmail = (email) => email?.trim().toLowerCase() === ENV.ADMIN_EMAIL?.trim().toLowerCase();
const withComputedOwner = (user) => {
    if (!user) return user;

    const plainUser = typeof user.toObject === "function" ? user.toObject() : user;
    return {
        ...plainUser,
        owner: isAdminEmail(plainUser.email),
    };
};

export const register = async (req, res) => {
    try {
        const { name, email, password } = req.body;
        if (!name || !email || !password) return res.status(400).json({ message: "Please provide all details" });

        const existingUser = await User.findOne({ email });
        if (existingUser) return res.status(400).json({ message: "User already exists" });

        const hashPassword = await bcrypt.hash(password, 10);
        const user = await User.create({
            name,
            email,
            password: hashPassword
        });

        const token = jwt.sign({ userId: user._id }, ENV.JWT_TOKEN);
        res.cookie("token", token, { httpOnly: true, sameSite: "lax" });

        return res.status(201).json({ message: `Welcome ${user.name}` });
    } catch (error) {
        console.log(error);
        return res.status(500).json({ message: "Internal server error" });
    }
};

export const login = async (req, res) => {
    try {
        const { email, password } = req.body;
        if (!email || !password) return res.status(400).json({ message: "Please provide all details" });

        const user = await User.findOne({ email });
        if (!user) return res.status(401).json({ message: "User does not exist" });

        const isPasswordCorrect = await bcrypt.compare(password, user.password);
        if (!isPasswordCorrect) return res.status(401).json({ message: "Invalid credentials" });

        const token = jwt.sign({ userId: user._id }, ENV.JWT_TOKEN);
        res.cookie("token", token, { httpOnly: true, sameSite: "lax" });

        return res.status(200).json({ message: `Welcome ${user.name}` });
    } catch (error) {
        console.log(error);
        return res.status(500).json({ message: "Internal server error" });
    }
};

export const forgotPassword = async (req, res) => {
    try {
        const { email } = req.body;

        if (!email) {
            return res.status(400).json({ message: "Please provide your email address" });
        }

        const user = await User.findOne({ email });

        if (!user) {
            return res.status(404).json({ message: "User not found" });
        }

        const resetToken = crypto.randomBytes(32).toString("hex");
        user.resetToken = resetToken;
        user.resetTokenExpiry = new Date(Date.now() + 60 * 60 * 1000);
        await user.save();

        const resetUrl = `${ENV.CLIENT_URL}/reset-password/${resetToken}`;

        if (!hasRealEmailConfig()) {
            return res.status(200).json({
                message: "Email credentials are missing, so the reset link is returned directly for development.",
                resetUrl,
            });
        }

        await sendEmail({
            to: user.email,
            subject: "Reset your E-Mart password",
            html: `
                <div style="font-family: Arial, sans-serif; line-height: 1.6; color: #1f2937;">
                    <h2 style="color: #111827;">Password reset request</h2>
                    <p>Hello ${user.name || "there"},</p>
                    <p>We received a request to reset your E-Mart account password.</p>
                    <p>
                        <a href="${resetUrl}" style="display:inline-block;padding:12px 20px;background:#111827;color:#ffffff;text-decoration:none;border-radius:8px;">
                            Reset Password
                        </a>
                    </p>
                    <p>This link will expire in 1 hour.</p>
                    <p>If you did not request this, you can ignore this email.</p>
                </div>
            `,
        });

        return res.status(200).json({ message: "Reset link sent to your email" });
    } catch (error) {
        console.log(error);
        return res.status(500).json({ message: "Failed to send reset email" });
    }
};

export const resetPassword = async (req, res) => {
    try {
        const { token } = req.params;
        const { password } = req.body;

        if (!password) {
            return res.status(400).json({ message: "Please provide a new password" });
        }

        const user = await User.findOne({
            resetToken: token,
            resetTokenExpiry: { $gt: new Date() },
        });

        if (!user) {
            return res.status(400).json({ message: "Invalid or expired reset token" });
        }

        const hashedPassword = await bcrypt.hash(password, 10);
        user.password = hashedPassword;
        user.resetToken = undefined;
        user.resetTokenExpiry = undefined;
        await user.save();

        return res.status(200).json({ message: "Password reset successful. You can now log in." });
    } catch (error) {
        console.log(error);
        return res.status(500).json({ message: "Failed to reset password" });
    }
};

export const getUser = async (req, res) => {
    try {
        const user = await User.findById(req.userId).select('-password');
        if (!user) return res.status(404).json({ message: "User not found" });

        return res.status(200).json(withComputedOwner(user));
    } catch (error) {
        console.log(error);
        return res.status(500).json({ message: "Internal server error" });
    }
};

export const logout = async (req, res) => {
    res.cookie("token", "", { httpOnly: true, maxAge: 0 });
    return res.status(200).json({ message: "User logged out successfully" });
};

export const getCartItem = async (req, res) => {
    try {
        const user = await User.findById(req.userId).populate('cartItem.product');
        if (!user) return res.status(404).json({ message: "User not found" });

        return res.status(200).json(user.cartItem);
    } catch (error) {
        console.log(error);
        return res.status(500).json({ message: "Internal server error" });
    }
};

export const updateProfile = async (req, res) => {
    try {
        const { name, email } = req.body;
        let profilePhoto;

        if (req.file) {
            const base64 = `data:${req.file.mimetype};base64,${req.file.buffer.toString('base64')}`;
            const uploadRes = await cloudinary.uploader.upload(base64, {
                folder: "Profile"
            });
            profilePhoto = uploadRes.secure_url;
        }

        const updateData = {};
        if (name) updateData.name = name;
        if (email) {
            updateData.email = email;
        }
        if (profilePhoto) updateData.profilePhoto = profilePhoto;

        const user = await User.findByIdAndUpdate(req.userId, updateData, { new: true });
        if (!user) return res.status(404).json({ message: "User not found" });

        return res.status(200).json({ message: "Profile updated successfully", user: withComputedOwner(user) });
    } catch (error) {
        console.log(error);
        return res.status(500).json({ message: "Internal server error" });
    }
};
