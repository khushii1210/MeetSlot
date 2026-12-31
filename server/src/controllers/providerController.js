import { createProfile } from "../services/providerService.js";

export async function createMyProfile(req, res) {
    const { businessName, bio, timezone } = req.body ?? {};
    const profile = await createProfile(req.user._id, { businessName, bio, timezone });
    res.status(201).json({ profile });
}