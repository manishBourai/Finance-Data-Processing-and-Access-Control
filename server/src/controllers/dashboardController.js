import { getCategoryOptions, getDashboardSummary } from "../services/dashboardService.js";

export async function getSummary(_req, res) {
  const summary = await getDashboardSummary();
  res.json(summary);
}

export async function getFilters(_req, res) {
  const categories = await getCategoryOptions();
  res.json({ categories });
}
