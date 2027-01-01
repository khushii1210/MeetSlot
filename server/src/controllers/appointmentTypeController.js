import { createAppointmentType, listAppointmentTypes } from "../services/appointmentTypeService.js";

export async function createMyAppointmentType(req, res) {
    const { name, description, durationMinutes } = req.body ?? {};
    const appointmentType = await createAppointmentType(req.user._id, { name, description, durationMinutes });
    res.status(201).json({ appointmentType });
}

export async function getMyAppointmentTypes(req, res) {
    const appointmentTypes = await listAppointmentTypes(req.user._id);
    res.status(200).json({ appointmentTypes });
}
