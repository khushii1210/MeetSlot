import ProviderProfile from "../models/ProviderProfile.js";

export function createProfile(userId, { businessName, bio, timezone }) {
    return ProviderProfile.create({ user: userId, businessName, bio, timezone });
}

export function findProfileByUser(userId) {
    return ProviderProfile.findOne({ user: userId });
}