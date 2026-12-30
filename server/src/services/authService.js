import User from "../models/User.js";
import { createToken } from "../utils/token.js";

export async function registerUser({ name, email, password, role }) {
    const user = await User.create({ name, email, password, role });
    return { user, token: createToken(user) };
}

export async function loginUser({ email, password }) {
    const user = await User.findOne({ email }).select("+password");
    const isMatch = user ? await user.comparePassword(password) : false;

    if (!isMatch) {
        const error = new Error("Invalid email or password");
        error.status = 401;
        throw error;
    }

    return { user, token: createToken(user) };
}