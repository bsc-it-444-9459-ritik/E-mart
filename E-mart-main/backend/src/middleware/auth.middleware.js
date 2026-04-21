// auth.middleware.js
import jwt from 'jsonwebtoken';
import { ENV } from '../config/env.js';
import { User } from '../model/user.model.js';

export const protectRoute = async (req, res, next) => {
    try {
        const token = req.cookies.token;
        if (!token) return res.status(401).json({ message: "Token not found" });

        const decoded = jwt.verify(token, ENV.JWT_TOKEN);
        if (!decoded) return res.status(401).json({ message: "User not logged in" });

        req.userId = decoded.userId; // use req.userId consistently
        next();
    } catch (error) {
        console.log(`Protect middleware error: ${error}`);
        return res.status(401).json({ message: "Authentication failed" });
    }
};

export const adminRoute = async (req, res, next) => {
    const userId = req.userId;
    if (!userId) return res.status(401).json({ message: "Please login as Admin" });

    const user = await User.findById(userId);
    if (!user) return res.status(401).json({ message: "Admin not found" });

    const normalizedUserEmail = user.email?.trim().toLowerCase();
    const normalizedAdminEmail = ENV.ADMIN_EMAIL?.trim().toLowerCase();

    if (normalizedUserEmail === normalizedAdminEmail) next();
    else return res.status(401).json({ message: "Access denied, Admin Only" });
};
