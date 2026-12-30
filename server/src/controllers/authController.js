import { registerUser, loginUser } from "../services/authService.js";

export async function register(req, res) {
    const { name, email, password, role } = req.body ?? {};
    const result = await registerUser({ name, email, password, role });
    res.status(201).json(result);
}

export async function login(req, res) {
    const { email, password } = req.body ?? {};

    if (typeof email != "string" || typeof password != "string") {
        return res.status(400).json({ message: "Email and password are required" });
    }

    const result = await loginUser({ email, password });
    res.status(200).json(result);
}

export function getMe(req, res) {
    res.status(200).json({ user: req.user });
}