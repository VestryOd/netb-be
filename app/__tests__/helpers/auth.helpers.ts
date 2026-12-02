import "@/config"; // keep first: circular import in this project
import express from "express";
import cookieParser from "cookie-parser";
import request from "supertest";
import authRouter from "@/routing/routes/public/auth.router";
import { authMiddleware } from "@/middlewares/auth.middleware";

export const testUser = {
  user_name: "Ann Test",
  user_email: "ann@test.com",
  user_password: "secret12",
};

export const app = express();
app.use(express.json(), cookieParser());
app.use("/auth", authRouter);
app.get("/me", authMiddleware, (req, res) => res.sendStatus(200));

export const cookieOf = (res: request.Response) =>
  res.headers["set-cookie"]?.[0].split(";")[0];

export const login = async () =>
  cookieOf(
    await request(app)
      .post("/auth/login")
      .send({
        user_email: testUser.user_email,
        user_password: testUser.user_password,
      })
      .expect(200)
  );

export const refresh = (cookie = "") =>
  request(app).post("/auth/refresh-token").set("Cookie", cookie);
