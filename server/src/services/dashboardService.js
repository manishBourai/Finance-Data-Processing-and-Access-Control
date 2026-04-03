import { FinancialRecord } from "../models/FinancialRecord.js";

export async function getDashboardSummary() {
  const [totals, categoryBreakdown, monthlyTrend, recentActivity] = await Promise.all([
    FinancialRecord.aggregate([
      { $match: { isDeleted: false } },
      {
        $group: {
          _id: "$type",
          total: { $sum: "$amount" }
        }
      }
    ]),
    FinancialRecord.aggregate([
      { $match: { isDeleted: false } },
      {
        $group: {
          _id: { category: "$category", type: "$type" },
          total: { $sum: "$amount" }
        }
      },
      { $sort: { total: -1 } }
    ]),
    FinancialRecord.aggregate([
      { $match: { isDeleted: false } },
      {
        $group: {
          _id: {
            year: { $year: "$date" },
            month: { $month: "$date" },
            type: "$type"
          },
          total: { $sum: "$amount" }
        }
      },
      { $sort: { "_id.year": 1, "_id.month": 1 } }
    ]),
    FinancialRecord.find({ isDeleted: false })
      .populate("createdBy", "name email")
      .sort({ date: -1, createdAt: -1 })
      .limit(5)
      .lean()
  ]);

  const totalIncome = totals.find((item) => item._id === "income")?.total || 0;
  const totalExpenses = totals.find((item) => item._id === "expense")?.total || 0;

  return {
    overview: {
      totalIncome,
      totalExpenses,
      netBalance: totalIncome - totalExpenses
    },
    categoryBreakdown: categoryBreakdown.map((item) => ({
      category: item._id.category,
      type: item._id.type,
      total: item.total
    })),
    monthlyTrend: monthlyTrend.map((item) => ({
      label: `${item._id.year}-${String(item._id.month).padStart(2, "0")}`,
      type: item._id.type,
      total: item.total
    })),
    recentActivity
  };
}

export async function getCategoryOptions() {
  const categories = await FinancialRecord.distinct("category", { isDeleted: false });
  return categories.sort((left, right) => left.localeCompare(right));
}
