import { FinancialRecord } from "../models/FinancialRecord.js";
import { ApiError } from "../utils/ApiError.js";

function buildRecordFilters(query) {
  const filter = { isDeleted: false };

  if (query.type) filter.type = query.type;
  if (query.category) filter.category = query.category;
  if (query.search) filter.notes = { $regex: query.search, $options: "i" };
  if (query.startDate || query.endDate) {
    filter.date = {};
    if (query.startDate) filter.date.$gte = new Date(query.startDate);
    if (query.endDate) {
      const endDate = new Date(query.endDate);
      endDate.setHours(23, 59, 59, 999);
      filter.date.$lte = endDate;
    }
  }

  return filter;
}

export async function listRecords(req, res) {
  const query = req.validated.query;
  const page = Number(query.page || 1);
  const limit = Math.min(Number(query.limit || 10), 50);
  const filter = buildRecordFilters(query);

  const [records, total] = await Promise.all([
    FinancialRecord.find(filter)
      .populate("createdBy", "name email role")
      .sort({ date: -1, createdAt: -1 })
      .skip((page - 1) * limit)
      .limit(limit),
    FinancialRecord.countDocuments(filter)
  ]);

  res.json({
    records,
    pagination: {
      page,
      limit,
      total,
      totalPages: Math.ceil(total / limit)
    }
  });
}

export async function createRecord(req, res) {
  const payload = req.validated.body;
  const record = await FinancialRecord.create({
    ...payload,
    date: new Date(payload.date),
    createdBy: req.user.id
  });

  const populated = await FinancialRecord.findById(record.id).populate("createdBy", "name email role");
  res.status(201).json({ record: populated });
}

export async function updateRecord(req, res) {
  const { recordId } = req.validated.params;
  const payload = req.validated.body;
  const record = await FinancialRecord.findOne({ _id: recordId, isDeleted: false });

  if (!record) {
    throw new ApiError(404, "Record not found");
  }

  Object.entries(payload).forEach(([key, value]) => {
    record[key] = key === "date" ? new Date(value) : value;
  });

  await record.save();
  const populated = await FinancialRecord.findById(record.id).populate("createdBy", "name email role");
  res.json({ record: populated });
}

export async function deleteRecord(req, res) {
  const { recordId } = req.params;
  const record = await FinancialRecord.findOne({ _id: recordId, isDeleted: false });

  if (!record) {
    throw new ApiError(404, "Record not found");
  }

  record.isDeleted = true;
  await record.save();

  res.status(204).send();
}
