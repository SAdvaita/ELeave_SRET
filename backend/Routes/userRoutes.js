import express from "express";
import {
    getAllUsers,
    getUserById,
    updateUser,
    deleteUser
} from "../Controllers/userController.js";
import { protect, roleMiddleware } from "../Middleware/roleMiddleware.js";

const userRouter = express.Router();

// All user routes require authentication and admin access
userRouter.use(protect);
userRouter.use(roleMiddleware(['admin']));

userRouter.route("/")
    .get(getAllUsers);

userRouter.route("/:id")
    .get(getUserById)
    .put(updateUser)
    .delete(deleteUser);

export default userRouter;
