import { io } from "next/cache";
import { mongoClient } from "./mongo";

interface SettingDocument {
  _id: string;
  key: string;
  value: number;
}

export async function addBoop(): Promise<number> {
  const colletion =
    mongoClient.connection.collection<SettingDocument>("settings");
  const result = await colletion.findOneAndUpdate(
    { key: "boopCounter" },
    { $inc: { value: 1 } },
    { upsert: true, returnDocument: "after" },
  );

  return result?.value ?? 1;
}

export async function getBoopCount(): Promise<number> {
  await io();
  const document = await mongoClient.connection
    .collection<SettingDocument>("settings")
    .findOne({ key: "boopCounter" });
  return document?.value ?? 0;
}
