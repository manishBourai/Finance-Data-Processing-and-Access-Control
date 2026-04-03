import request from "supertest";
import { afterAll, beforeAll, describe, expect, it } from "vitest";
import mongoose from "mongoose";
import { MongoMemoryServer } from "mongodb-memory-server";
import { createApp } from "../src/app.js";
import { ROLES } from "../src/constants/roles.js";
import { User } from "../src/models/User.js";

let mongoServer;
const app = createApp();

beforeAll(async () => {
  mongoServer = await MongoMemoryServer.create();
  await mongoose.connect(mongoServer.getUri());

  await User.create({
    name: "Admin",
    email: "admin@test.com",
    password: "Admin@123",
    role: ROLES.ADMIN
  });
});

afterAll(async () => {
  await mongoose.disconnect();
  await mongoServer.stop();
});

describe("auth login", () => {
  it("returns a token for valid credentials", async () => {
    const response = await request(app).post("/api/auth/login").send({
      email: "admin@test.com",
      password: "Admin@123"
    });

    expect(response.statusCode).toBe(200);
    expect(response.body.token).toBeTruthy();
    expect(response.body.user.email).toBe("admin@test.com");
  });
});
