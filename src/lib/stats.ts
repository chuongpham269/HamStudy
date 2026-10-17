import { connectDB } from "@/lib/db";
import { DailyStat } from "@/models";

export type DailyStatField =
  | "watchMin"
  | "readMin"
  | "reviewCount"
  | "examCount"
  | "speakingCount"
  | "loginCount";

const VN_DATE = new Intl.DateTimeFormat("en-CA", {
  timeZone: "Asia/Ho_Chi_Minh",
  year: "numeric",
  month: "2-digit",
  day: "2-digit",
});

/** Calendar date in Asia/Ho_Chi_Minh as YYYY-MM-DD. */
export function vnDate(at: Date = new Date()): string {
  return VN_DATE.format(at);
}

/** Atomically add `amount` to today's counter for the user (upserting the day). */
export async function addDailyStat(userId: string, field: DailyStatField, amount = 1) {
  await connectDB();
  const filter = { userId, date: vnDate() };
  const update = { $inc: { [field]: amount } };
  try {
    await DailyStat.updateOne(filter, update, { upsert: true });
  } catch (err) {
    // Concurrent first writes of the day can race on the unique (userId, date) index.
    if ((err as { code?: number }).code !== 11000) throw err;
    await DailyStat.updateOne(filter, update);
  }
}
