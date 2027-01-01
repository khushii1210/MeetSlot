import AppointmentType from "../models/AppointmentType.js";
import { findProfileByUser } from "./providerService.js";

async function requireProfile(userId) {
    const profile = await findProfileByUser(userId);

    if (!profile) {
        const error = new Error("Create your provider profile first");
        error.status = 404;
        throw error;
    }

    return profile;
}

export async function createAppointmentType(userId, { name, description, durationMinutes }) {
    const profile = await requireProfile(userId);
    return AppointmentType.create({ provider: profile._id, name, description, durationMinutes });
}

export async function listAppointmentTypes(userId) {
    const profile = await requireProfile(userId);
    return AppointmentType.find({ provider: profile._id }).sort({ createdAt: -1 });
}
