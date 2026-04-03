import { Router } from "express";
import { createRecord, deleteRecord, listRecords, updateRecord } from "../controllers/recordController.js";
import { allowRecordReadAccess, allowWriteAccess, authenticate } from "../middlewares/auth.js";
import { asyncHandler } from "../utils/asyncHandler.js";
import { validate } from "../middlewares/validate.js";
import { createRecordSchema, listRecordSchema, updateRecordSchema } from "../validators/recordValidators.js";

export const recordRouter = Router();

recordRouter.use(authenticate);
recordRouter.get("/", allowRecordReadAccess, validate(listRecordSchema), asyncHandler(listRecords));
recordRouter.post("/", allowWriteAccess, validate(createRecordSchema), asyncHandler(createRecord));
recordRouter.patch("/:recordId", allowWriteAccess, validate(updateRecordSchema), asyncHandler(updateRecord));
recordRouter.delete("/:recordId", allowWriteAccess, asyncHandler(deleteRecord));
