import mongoose from "mongoose";
import dotenv from "dotenv";
import User from "./Models/userModel.js";
import Department from "./Models/departmentModel.js";
import AcademicCalendar from "./Models/academicCalendarModel.js";

dotenv.config();

const DB_URI = process.env.MONGO_URI || "mongodb://127.0.0.1:27017/LeaveManagementDB";

const seedDB = async () => {
    try {
        await mongoose.connect(DB_URI);
        console.log("MongoDB connected for seeding.");

        // Clear existing data
        await User.deleteMany();
        await Department.deleteMany();
        await AcademicCalendar.deleteMany();
        console.log("Old data cleared.");

        // 1. Seed Departments
        const deptNames = [
            { name: "Computer Science (AI & ML)", code: "CSE-AIML" },
            { name: "Computer Science (AI & Data Science)", code: "CSE-AIDA" },
            { name: "Computer Science (Medical Engineering)", code: "CSE-Medical engineering" },
            { name: "Computer Science (Cybersecurity)", code: "CSE-cybersecurity" },
            { name: "Electronics & Communication Engineering", code: "ECE" }
        ];

        const createdDepts = await Department.insertMany(deptNames.map(d => ({
            ...d,
            batches: ['2022-2026', '2023-2027', '2024-2028', '2025-2029']
        })));
        console.log("Departments seeded.");

        // 2. Seed Academic Calendar
        await AcademicCalendar.create({
            semesterName: "Even Semester 2026",
            startDate: new Date("2026-01-10"),
            endDate: new Date("2026-06-15"),
            examPeriods: [
                { name: "Mid-Term", start: new Date("2026-03-01"), end: new Date("2026-03-07") },
                { name: "Finals", start: new Date("2026-06-01"), end: new Date("2026-06-15") }
            ],
            holidays: [
                { date: new Date("2026-01-26"), name: "Republic Day" },
                { date: new Date("2026-04-14"), name: "Dr. Ambedkar Jayanti" }
            ],
            isActive: true
        });
        console.log("Academic calendar seeded.");

        // 3. Seed Users
        const usersToCreate = [];

        // Admin
        usersToCreate.push({
            name: "System Admin", email: "admin@sret.edu", password: "password123", role: "admin", department: "General", designation: "Administrator"
        });

        // Dean
        usersToCreate.push({
            name: "Dr. Smith (Dean)", email: "dean@sret.edu", password: "password123", role: "dean", department: "General", designation: "Dean of Academics", staffId: "DEAN001"
        });

        // Vice Dean
        usersToCreate.push({
            name: "Dr. Taylor (Vice Dean)", email: "vicedean@sret.edu", password: "password123", role: "vice_dean", department: "General", designation: "Vice Dean", staffId: "VDEAN001"
        });

        // HODs (One for each dept)
        const hodIds = {};
        for (const dept of createdDepts) {
            const hod = await User.create({
                name: `Dr. ${dept.code} HOD`, email: `hod_${dept.code.toLowerCase().replace(/[^a-z]/g, '')}@sret.edu`, password: "password123", role: "hod", department: dept.code, designation: "Head of Department", staffId: `HOD-${dept.code}`
            });
            hodIds[dept.code] = hod._id;
            
            // Assign HOD to department
            dept.hodId = hod._id;
            await dept.save();
        }

        // Mentors
        const mentorIds = [];
        for (let i = 1; i <= 3; i++) {
            const mentor = await User.create({
                name: `Mrs. Mentor ${i} (CSE-AIML)`, email: `mentor${i}@sret.edu`, password: "password123", role: "mentor", department: "CSE-AIML", designation: "Assistant Professor", staffId: `MEN-AIML-00${i}`
            });
            mentorIds.push(mentor._id);
        }

        // Students
        for (let i = 1; i <= 5; i++) {
            usersToCreate.push({
                name: `Student AIML ${i}`, email: `student${i}.aiml@sret.edu`, password: "password123", role: "student", department: "CSE-AIML", designation: "Student", rollNumber: `22AIML00${i}`, batch: "2022-2026", semester: 8, section: "A", mentorId: mentorIds[i % mentorIds.length]
            });
        }

        await User.insertMany(usersToCreate);
        console.log("Users (Admin, Dean, Students) seeded.");

        console.log("Database perfectly seeded with SRET structure! 🌿");
        process.exit(0);

    } catch (error) {
        console.error("Seeding error:", error);
        process.exit(1);
    }
};

seedDB();
