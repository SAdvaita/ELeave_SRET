import mongoose from "mongoose";

const academicCalendarSchema = new mongoose.Schema({
    semesterName: {
        type: String,
        required: true,
        trim: true, // e.g. "Even Semester 2026"
    },
    startDate: {
        type: Date,
        required: true
    },
    endDate: {
        type: Date,
        required: true
    },
    examPeriods: [{
        name: String, // e.g., "Mid-Term", "Finals"
        start: Date,
        end: Date
    }],
    holidays: [{
        date: Date,
        name: String
    }],
    isActive: {
        type: Boolean,
        default: true
    } // Usually only one semester is active at a time
}, { timestamps: true });

const AcademicCalendar = mongoose.model("AcademicCalendar", academicCalendarSchema);

export default AcademicCalendar;
