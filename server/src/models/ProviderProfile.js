import mongoose from "mongoose";

function isValidTimeZone(value) {
    try {
        new Intl.DateTimeFormat("en-US", {
            timeZone: value
        });
        return true;
    } catch {
        return false;
    }
}

const providerProfileSchema = new mongoose.Schema({
    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true,
        unique: true,
    },
    businessName: {
        type: String,
        required: [true, "Business name is required"],
        trim: true,
        maxlength: 80,
    },
    bio: {
        type: String,
        trim: true,
        maxlength: 500,
    },

    timezone: {
        type: String,
        required: [true, "Timezone is required"],
        validate: {
            validator: isValidTimeZone,
            message: "Enter a valid time zone, like Asia/Kolkata",
        },
    },
}, { timestamps: true });

export default mongoose.model("ProviderProfile", providerProfileSchema);