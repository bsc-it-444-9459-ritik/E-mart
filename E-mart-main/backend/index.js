// server.js
import express from "express";
import { ENV } from "./src/config/env.js";
import { connectDB } from "./src/config/db.js";
import cookieParser from "cookie-parser";
import cors from "cors";

// Routes
import userRoute from "./src/routes/user.route.js";
import productRoute from "./src/routes/product.route.js";
import cartRoute from "./src/routes/cart.route.js";
import paymentRoute from "./src/routes/payment.route.js";
import analyticRoute from "./src/routes/analytic.route.js";
import siteRoute from "./src/routes/site.route.js";

const app = express();

// -------------------- MIDDLEWARE --------------------
// CORS: allow your React frontend origin
app.use(cors({
    origin: 'http://localhost:5173', // frontend URL
    credentials: true               // allow cookies
}));

// Parse cookies and JSON
app.use(cookieParser());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// -------------------- ROUTES --------------------
app.use('/api', userRoute);
app.use('/api/product', productRoute);
app.use('/api/cart', cartRoute);
app.use('/api/payment', paymentRoute);
app.use('/api/analytic', analyticRoute);
app.use('/api/site', siteRoute);

// -------------------- START SERVER --------------------
const startServer = async () => {
    try {
        await connectDB(); // connect to MongoDB first
        app.listen(ENV.PORT, () => {
            console.log(`Server started on port ${ENV.PORT}`);
            console.log("Email config status:", {
                emailUserLoaded: Boolean(ENV.EMAIL_USER?.trim()),
                emailPassLoaded: Boolean(ENV.EMAIL_PASS?.trim()),
                emailUserPreview: ENV.EMAIL_USER ? `${ENV.EMAIL_USER.slice(0, 3)}***` : "missing",
            });
        });
    } catch (err) {
        console.error("Failed to start server:", err);
        process.exit(1);
    }
};

startServer();
