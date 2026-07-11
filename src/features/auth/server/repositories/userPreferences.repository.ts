import { DBRepository } from "@/features/chat/server/repositories/repository";

export class UserPreferencesRepository extends DBRepository {
  /*
   * Update preferred provider
   */
  async updatePreferredProvider(userId: string, provider: string) {
    const supabase = this.client;

    const { data, error } = await supabase
      .from("user_preferences")
      .update({ pref_provider: provider })
      .eq("id", userId)
      .select("id, pref_provider, pref_model, byok_enabled");
    if (error) throw new Error(error.message);

    return data?.[0] ?? null;
  }

  /*
   * Update preferred model
   */
  async updatePreferredModel(userId: string, model: string) {
    const supabase = this.client;

    const { data, error } = await supabase
      .from("user_preferences")
      .update({ pref_model: model })
      .eq("id", userId)
      .select("id, pref_provider, pref_model, byok_enabled");
    if (error) throw new Error(error.message);

    return data?.[0] ?? null;
  }

  /*
   * Get preferrence data
   */
  async getPreferences(userId: string) {
    const supabase = this.client;

    const { data, error } = await supabase
      .from("user_preferences")
      .select("id, pref_provider, pref_model, byok_enabled")
      .eq("id", userId)
      .limit(1);
    if (error) throw new Error(error.message);

    return data?.[0] ?? null;
  }

  /*
   * Toggle byokEnabled flag
   */
  async toggleByokEnabled(userId: string, byokEnabled: boolean) {
    const supabase = this.client;

    const { data, error } = await supabase
      .from("user_preferences")
      .update({ byok_enabled: byokEnabled })
      .eq("id", userId)
      .select("id, pref_provider, pref_model, byok_enabled");
    if (error) throw new Error(error.message);

    return data?.[0] ?? null;
  }

  /*
   * Get User Gen & Deployment limits
   */
  async getUserLimits(userId: string) {
    const supabase = this.client;
    const { data, error } = await supabase.rpc("get_user_limits", {
      p_user_id: userId,
    });

    if (error) throw new Error(error.message);

    const rows = Array.isArray(data) ? data : [];
    const payload = (rows[0] ?? null) as {
      gen_num?: unknown;
      dep_num?: unknown;
      gen_limit?: unknown;
      dep_limit?: unknown;
    } | null;

    const toNumber = (value: unknown): number => {
      if (typeof value === "number" && Number.isFinite(value)) return value;
      if (typeof value === "bigint") return Number(value);
      if (typeof value === "string") {
        const parsed = Number(value);
        return Number.isFinite(parsed) ? parsed : 0;
      }
      return 0;
    };

    return {
      genNum: toNumber(payload?.gen_num),
      depNum: toNumber(payload?.dep_num),
      genLimit: toNumber(payload?.gen_limit),
      depLimit: toNumber(payload?.dep_limit),
    };
  }
}
