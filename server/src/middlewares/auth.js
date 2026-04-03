import { User } from "../models/User.js";
import { ROLES } from "../constants/roles.js";
import { ApiError } from "../utils/ApiError.js";
import { verifyToken } from "../utils/jwt.js";
import { asyncHandler } from "../utils/asyncHandler.js";

export const authenticate = asyncHandler(async (req, _res, next) => {
  const header = req.headers.authorization || "";
  const token = header.startsWith("Bearer ") ? header.replace("Bearer ", "") : null;

  if (!token) {
    throw new ApiError(401, "Authentication required");
  }

  const payload = verifyToken(token);
  const user = await User.findById(payload.sub).select("-password");

  if (!user || !user.isActive) {
    throw new ApiError(401, "Invalid or inactive user");
  }

  req.user = user;
  next();
});

export function authorize(...allowedRoles) {
  return (req, _res, next) => {
    if (!req.user) {
      return next(new ApiError(401, "Authentication required"));
    }

    if (!allowedRoles.includes(req.user.role)) {
      return next(new ApiError(403, "You do not have permission to perform this action"));
    }

    return next();
  };
}

export const allowDashboardAccess = authorize(ROLES.ADMIN, ROLES.ANALYST, ROLES.VIEWER);
export const allowRecordReadAccess = authorize(ROLES.ADMIN, ROLES.ANALYST);
export const allowWriteAccess = authorize(ROLES.ADMIN);
