import mongoose from "mongoose";
import bcrypt from "bcrypt";

const userSchema = new mongoose.Schema({
    name: {
        type: String,
        required: [true, "Name is required"],
        trim: true
    },
    email: {
        type: String,
        required: [true, "Email is required"],
        unique: true,
        lowercase: true,
        trim: true
    },
    password: {
        type: String,
        required: [true, "Password is required"],
        minlength: 6
    },
    gender: {
        type: String,
        enum: ['male', 'female', 'other'],
        default: 'male'
    },
    role: {
        type: String,
        enum: ['student', 'mentor', 'hod', 'vice_dean', 'dean', 'admin'],
        default: 'student'
    },
    
    // --- Faculty / Staff Specific Fields ---
    staffId: {
        type: String,
        trim: true
    },
    designation: {
        type: String,
        default: 'Assistant Professor',
        trim: true
    },
    joiningDate: {
        type: Date,
        default: Date.now
    },
    monthlySalary: {
        type: Number,
        default: 30000
    },

    // --- Student Specific Fields ---
    rollNumber: {
        type: String,
        trim: true
    },
    batch: {
        type: String, // e.g., '2022-2026'
        trim: true
    },
    semester: {
        type: Number, // 1 to 8
        min: 1,
        max: 8
    },
    section: {
        type: String,
        trim: true
    },
    mentorId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User'
    },
    parentEmail: {
        type: String,
        lowercase: true,
        trim: true
    },
    parentPhone: {
        type: String,
        trim: true
    },

    // --- Shared Fields ---
    department: {
        type: String,
        enum: ['CSE-AIML', 'CSE-AIDA', 'CSE-Medical engineering', 'CSE-cybersecurity', 'ECE', 'General'],
        default: 'General',
        trim: true
    },
    phone: {
        type: String,
        default: ''
    },
    // Academic Leave Balances
    leaveBalances: {
        CL: { type: Number, default: 2 },    // Casual Leave (Max 2 consecutive)
        ML: { type: Number, default: 0 },    // Medical Leave 
        EL: { type: Number, default: 0 },    // Exam/Study Leave
        OD: { type: Number, default: 0 },    // On Duty
        IL: { type: Number, default: 0 },    // Internship Leave
        PL: { type: Number, default: 5 },    // Personal Leave (Max 5/sem)
        BL: { type: Number, default: 3 },    // Bereavement
        LWP: { type: Number, default: 0 }    // Leave Without Pay (Faculty tracking)
    },
    profilePicture: {
        type: String,
        default: ''
    },
    isActive: {
        type: Boolean,
        default: true
    }
}, { timestamps: true });

// Hash password before saving
userSchema.pre("save", async function (next) {
    if (!this.isModified("password")) {
        return next();
    }
    try {
        const salt = await bcrypt.genSalt(10);
        this.password = await bcrypt.hash(this.password, salt);
        next();
    } catch (error) {
        next(error);
    }
});

// Method to compare password
userSchema.methods.comparePassword = async function (candidatePassword) {
    return await bcrypt.compare(candidatePassword, this.password);
};

const User = mongoose.model("User", userSchema);

export default User;
