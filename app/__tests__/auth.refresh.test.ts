import { accessSecret } from "@/config";
import jwt from "jsonwebtoken";
import request from "supertest";
import {
  app,
  refresh,
  testUser,
  login,
  cookieOf,
} from "@/__tests__/helpers/auth.helpers";
import { createUser } from "@/db/user.db";

describe("refresh token", () => {
  beforeAll(async () => createUser(testUser));

  it("returns 401 token_expired for an expired cookie", async () => {
    const token = jwt.sign({}, accessSecret, { expiresIn: -10 });
    const res = await request(app).get("/me").auth(token, { type: "bearer" });
    expect(res.status).toBe(401);
    expect(res.body.code).toBe("token_expired");
  });

  it("returns 401 without a refresh cookie", async () => {
    expect((await refresh()).status).toBe(401);
  });

  it("two parallel refreshes get one new cookie", async () => {
    const cookie = await login();
    const res = await Promise.all([refresh(cookie), refresh(cookie)]);
    expect(res.map((r) => r.status)).toEqual([200, 200]);
    expect(res.filter(cookieOf)).toHaveLength(1);
  });

  it("late reuse of an old token revokes the session", async () => {
    const c1 = await login();
    const c2 = cookieOf(await refresh(c1).expect(200));
    jest.spyOn(Date, "now").mockReturnValue(Date.now() + 11000);
    expect((await refresh(c1)).status).toBe(401);
    expect((await refresh(c2)).status).toBe(401);
  });
});
