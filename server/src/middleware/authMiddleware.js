import jwt from "jsonwebtoken";
import User from "../models/User.js";

export async function protect(req, res, next) {
    const header = req.headers.authorization;

    if (!header || !header.startsWith("Bearer ")) {
        return res.status(401).json({ message: "Please log in" });
    }

    const token = header.split(" ")[1];

    let payload;
    try {
        payload = jwt.verify(token, process.env.JWT_SECRET, {algorithms: ["HS256"]})
    } catch {
        return res.status(401).json({ message: "Invalid or expired token" });
    }

    const user = await User.findById(payload.sub);
    if (!user) {
        return res.status(401).json({ message: "User no longer exists" });
    }

    req.user = user;
    next();
}

export function requireRole(...roles) {
    return (req, res, next) => {
        if (!roles.includes(req.user.role)) {
            return res.status(403).json({ message: "You are not allowed to do this" });
        }
        next();
    };
}