import express from "express";
import authRoutes from "./routes/authRoutes.js";
import providerRoutes from "./routes/providerRoutes.js";

const app = express();

app.use(express.json());

app.get("/api/health", (req, res) => {
    res.status(200).json({ status: "ok" });
});

app.use("/api/auth", authRoutes);
app.use("/api/providers", providerRoutes);

app.use((req, res) => {
    res.status(404).json({ message: "Route not found" });
});

app.use((err, req, res, next) => {
    if (err.name === "ValidationError") {
        return res.status(400).json({ message: err.message });
    }
    if (err.code === 11000) {
        const message = err.keyPattern?.email
            ? "Email is already registered"
            : "Profile already exists";
        return res.status(409).json({ message });
    }

    console.error(err);
    const status = err.status || 500;
    res.status(status).json({ message: status < 500 ? err.message : "Something went wrong", });
})

export default app;