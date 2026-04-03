import { Router } from "express";
import { createUser, listUsers, updateUser } from "../controllers/userController.js";
import { allowWriteAccess, authenticate } from "../middlewares/auth.js";
import { asyncHandler } from "../utils/asyncHandler.js";
import { validate } from "../middlewares/validate.js";
import { createUserSchema, updateUserSchema } from "../validators/userValidators.js";

export const userRouter = Router();

userRouter.use(authenticate, allowWriteAccess);
userRouter.get("/", asyncHandler(listUsers));
userRouter.post("/", validate(createUserSchema), asyncHandler(createUser));
userRouter.patch("/:userId", validate(updateUserSchema), asyncHandler(updateUser));
