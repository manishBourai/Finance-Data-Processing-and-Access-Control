import { User } from "../models/User.js";
import { ApiError } from "../utils/ApiError.js";

export async function listUsers(_req, res) {
  const users = await User.find().select("-password").sort({ createdAt: -1 });
  res.json({ users });
}

export async function createUser(req, res) {
  const payload = req.validated.body;
  const existingUser = await User.findOne({ email: payload.email.toLowerCase() });

  if (existingUser) {
    throw new ApiError(409, "Email is already in use");
  }

  const user = await User.create({
    ...payload,
    email: payload.email.toLowerCase()
  });

  res.status(201).json({
    user: {
      id: user.id,
      name: user.name,
      email: user.email,
      role: user.role,
      isActive: user.isActive
    }
  });
}

export async function updateUser(req, res) {
  const { userId } = req.validated.params;
  const payload = req.validated.body;
  const user = await User.findById(userId);

  if (!user) {
    throw new ApiError(404, "User not found");
  }

  if (payload.email && payload.email !== user.email) {
    const emailTaken = await User.findOne({ email: payload.email.toLowerCase(), _id: { $ne: userId } });
    if (emailTaken) {
      throw new ApiError(409, "Email is already in use");
    }
    user.email = payload.email.toLowerCase();
  }

  if (payload.name !== undefined) user.name = payload.name;
  if (payload.password !== undefined) user.password = payload.password;
  if (payload.role !== undefined) user.role = payload.role;
  if (payload.isActive !== undefined) user.isActive = payload.isActive;

  await user.save();

  res.json({
    user: {
      id: user.id,
      name: user.name,
      email: user.email,
      role: user.role,
      isActive: user.isActive
    }
  });
}
