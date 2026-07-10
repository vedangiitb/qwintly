import { UserPreferencesRepository } from "@/features/auth/server/repositories/userPreferences.repository";
import { getDailyMessageUsageService } from "@/features/auth/server/services/getDailyMessageUsage.service";
import { getHandler } from "@/lib/apiHandler";
import { verifyToken } from "@/lib/verifyToken";

export const runtime = "nodejs";

export const GET = getHandler(async ({ token }) => {
  const userId = await verifyToken(token);

  const repo = new UserPreferencesRepository(token);
  const userLimits = await repo.getUserLimits(userId);
  const dailyMessageUsage = await getDailyMessageUsageService(userId);

  return {
    genNum: userLimits.genNum,
    depNum: userLimits.depNum,
    genLimit: userLimits.genLimit,
    depLimit: userLimits.depLimit,
    messageNum: dailyMessageUsage.count,
    messageLimit: dailyMessageUsage.limit,

    // Include snake_case equivalents as well for client convenience/compatibility
    gen_num: userLimits.genNum,
    dep_num: userLimits.depNum,
    gen_limit: userLimits.genLimit,
    dep_limit: userLimits.depLimit,
    message_num: dailyMessageUsage.count,
    message_limit: dailyMessageUsage.limit,
  };
});
