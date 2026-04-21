import nodemailer from "nodemailer";
import { ENV } from "../config/env.js";

const hasRealEmailConfig = () => {
  const user = ENV.EMAIL_USER?.trim();
  const pass = ENV.EMAIL_PASS?.trim();

  if (!user || !pass) return false;
  if (pass === "your_gmail_app_password_here") return false;

  return true;
};

export const sendEmail = async ({ to, subject, html }) => {
  if (!hasRealEmailConfig()) {
    throw new Error("Email credentials are missing in environment variables");
  }

  const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: {
      user: ENV.EMAIL_USER,
      pass: ENV.EMAIL_PASS,
    },
  });

  await transporter.sendMail({
    from: ENV.EMAIL_USER,
    to,
    subject,
    html,
  });
};

export { hasRealEmailConfig };
