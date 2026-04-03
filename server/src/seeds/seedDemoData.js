import mongoose from "mongoose";
import { env } from "../config/env.js";
import { ROLES } from "../constants/roles.js";
import { connectDatabase } from "../db/mongoose.js";
import { FinancialRecord } from "../models/FinancialRecord.js";
import { User } from "../models/User.js";

async function seed() {
  await connectDatabase();

  await Promise.all([User.deleteMany({}), FinancialRecord.deleteMany({})]);

  const admin = await User.create({
    name: "Admin User",
    email: env.seedAdminEmail,
    password: env.seedAdminPassword,
    role: ROLES.ADMIN
  });

  const analyst = await User.create({
    name: "Analyst User",
    email: "analyst@example.com",
    password: "Analyst@123",
    role: ROLES.ANALYST
  });

  await User.create({
    name: "Viewer User",
    email: "viewer@example.com",
    password: "Viewer@123",
    role: ROLES.VIEWER
  });

  await FinancialRecord.insertMany([
    { amount: 150000, type: "income", category: "Revenue", date: new Date("2026-01-05"), notes: "January retainer", createdBy: admin.id },
    { amount: 25000, type: "expense", category: "Payroll", date: new Date("2026-01-10"), notes: "Contractor payout", createdBy: admin.id },
    { amount: 18000, type: "expense", category: "Infrastructure", date: new Date("2026-02-02"), notes: "Cloud hosting", createdBy: analyst.id },
    { amount: 94000, type: "income", category: "Consulting", date: new Date("2026-02-14"), notes: "Project delivery", createdBy: analyst.id },
    { amount: 12000, type: "expense", category: "Marketing", date: new Date("2026-03-01"), notes: "Paid campaigns", createdBy: admin.id },
    { amount: 76000, type: "income", category: "Subscription", date: new Date("2026-03-20"), notes: "Platform renewals", createdBy: analyst.id }
  ]);

  console.log("Seed complete");
  console.log(`Admin: ${env.seedAdminEmail} / ${env.seedAdminPassword}`);
  console.log("Analyst: analyst@example.com / Analyst@123");
  console.log("Viewer: viewer@example.com / Viewer@123");

  await mongoose.disconnect();
}

seed().catch(async (error) => {
  console.error(error);
  await mongoose.disconnect();
  process.exit(1);
});
