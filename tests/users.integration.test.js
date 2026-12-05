import { describe, it, before, after, afterEach } from "node:test";
import assert from "node:assert/strict";
import app from "../app.js";
import AppDataSource from "../src/config/data-source.js";
import User from "../src/entities/Users.js";

describe("POST /users integration test (PostgreSQL)", () => {
  let server;
  let baseUrl;
  const createdEmails = [];

  before(async () => {
    if (!AppDataSource.isInitialized) {
      await AppDataSource.initialize();
    }
    await new Promise((resolve) => {
      server = app.listen(0, () => {
        const { port } = server.address();
        baseUrl = `http://127.0.0.1:${port}`;
        resolve();
      });
    });
  });

  afterEach(async () => {
    if (createdEmails.length > 0 && AppDataSource.isInitialized) {
      const userRepo = AppDataSource.getRepository(User);
      for (const email of createdEmails) {
        await userRepo.delete({ email });
      }
      createdEmails.length = 0;
    }
  });

  after(async () => {
    if (server) {
      await new Promise((resolve) => server.close(resolve));
    }
    if (AppDataSource.isInitialized) {
      await AppDataSource.destroy();
    }
  });

  it("should register a new user, store it in PostgreSQL, and return 201", async () => {
    const testUser = {
      name: "Integration Test User",
      email: `test_${Date.now()}@example.com`,
      password: "SecurePassword123!",
      age: 24,
    };
    createdEmails.push(testUser.email);

    const response = await fetch(`${baseUrl}/users`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(testUser),
    });

    assert.equal(response.status, 201);
    const body = await response.json();
    assert.equal(body.message, "User registered successfully");
    assert.equal(body.user.name, testUser.name);
    assert.equal(body.user.email, testUser.email);
    assert.equal(body.user.age, testUser.age);
    assert.ok(body.user.id, "Returned user should have an id");
    assert.equal(body.user.password, undefined, "Password should not be returned");

    // Verify directly in PostgreSQL database
    const userRepo = AppDataSource.getRepository(User);
    const dbUser = await userRepo.findOneBy({ email: testUser.email });
    assert.ok(dbUser, "User should exist in PostgreSQL");
    assert.equal(dbUser.name, testUser.name);
    assert.equal(dbUser.email, testUser.email);
    assert.equal(dbUser.age, testUser.age);
    assert.notEqual(dbUser.password, testUser.password, "Password should be hashed in DB");
  });
});
