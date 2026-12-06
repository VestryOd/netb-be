import { Schema, model } from "mongoose";

const sessionModel = new Schema({
  _id: String,
  userId: String,
  tokenHash: String,
  prevTokenHash: String,
  rotatedAt: Date,
  expiresAt: { type: Date, expires: 0 },
});

export const SessionModel = model("Session", sessionModel);
