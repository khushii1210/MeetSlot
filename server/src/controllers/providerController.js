import { createProfile, findProfileByUser } from "../services/providerService.js";

export async function getMyProfile(req, res) {
    const profile = await findProfileByUser(req.user._id);

    if (!profile) {
        return res.status(404).json({ message: "Profile not found" });
    }

    res.status(200).json({ profile });
}

export async function createMyProfile(req, res) {
    const { businessName, bio, timezone } = req.body ?? {};
    const profile = await createProfile(req.user._id, { businessName, bio, timezone });
    res.status(201).json({ profile });
}