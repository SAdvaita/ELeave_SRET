import User from "../Models/userModel.js";
import jwt from "jsonwebtoken";

// Verify JWT token and authenticate user
export const authMiddleware = async (req, res, next) => {
    const token = req.cookies.token || '';

    if (!token) {
        return res.status(401).json({ message: "Unauthorized: No token provided" });
    }

    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        req.user = await User.findById(decoded.id).select('-password');

        if (!req.user) {
            return res.status(401).json({ message: "Unauthorized: User not found" });
        }

        next();
    } catch (error) {
        return res.status(401).json({ message: "Unauthorized: Invalid token" });
    }
};

// roleMiddleware from roleMiddleware.js should be used for role guarding instead.
