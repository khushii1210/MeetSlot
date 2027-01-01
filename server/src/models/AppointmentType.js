import mongoose from "mongoose";

const appointmentTypeSchema = new mongoose.Schema({
    provider: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "ProviderProfile",
        required: true,
        index: true,
    },
    name: {
        type: String,
        required: [true, "Service name is required"],
        trim: true,
        maxlength: 80,
    },
    description: {
        type: String,
        trim: true,
        maxlength: 500,
    },
    durationMinutes: {
        type: Number,
        required: [true, "Duration is required"],
        min: [5, "Duration must be at least 5 minutes"],
        max: [480, "Duration cannot be more than 480 minutes"],
        validate: {
            validator: Number.isInteger,
            message: "Duration must be a whole number",
        },
    },
    isActive: {
        type: Boolean,
        default: true,
    },
}, { timestamps: true });

export default mongoose.model("AppointmentType", appointmentTypeSchema);
