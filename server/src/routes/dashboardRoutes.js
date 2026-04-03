import { Router } from "express";
import { getFilters, getSummary } from "../controllers/dashboardController.js";
import { allowDashboardAccess, authenticate } from "../middlewares/auth.js";
import { asyncHandler } from "../utils/asyncHandler.js";

export const dashboardRouter = Router();

dashboardRouter.use(authenticate, allowDashboardAccess);
dashboardRouter.get("/summary", asyncHandler(getSummary));
dashboardRouter.get("/filters", asyncHandler(getFilters));
