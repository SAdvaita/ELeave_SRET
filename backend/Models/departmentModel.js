import mongoose from "mongoose";

const departmentSchema = new mongoose.Schema({
    name: {
        type: String,
        required: [true, "Department name is required"],
        trim: true,
        unique: true
    },
    code: {
        type: String,
        required: [true, "Department code is required"],
        enum: ['CSE-AIML', 'CSE-AIDA', 'CSE-Medical engineering', 'CSE-cybersecurity', 'ECE', 'General'],
        trim: true,
        unique: true
    },
    hodId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User'
    },
    batches: [{
        type: String, // e.g., '2022-2026'
        trim: true
    }],
    isActive: {
        type: Boolean,
        default: true
    }
}, { timestamps: true });

const Department = mongoose.model("Department", departmentSchema);

export default Department;
