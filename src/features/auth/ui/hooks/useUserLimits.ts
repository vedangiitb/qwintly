"use client";

import { useCallback, useEffect, useState } from "react";
import { getUserLimitsAndUsage } from "@/features/auth/ui/api/preferences.api";
import { UserLimitsAndUsage } from "@/features/auth/types/auth.types";

export function useUserLimits() {
  const [limits, setLimits] = useState<UserLimitsAndUsage | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchLimits = useCallback(async () => {
    setIsLoading(true);
    setError(null);
    try {
      const data = await getUserLimitsAndUsage();
      setLimits(data ?? null);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Failed to load user limits");
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchLimits();
  }, [fetchLimits]);

  return {
    limits,
    isLoading,
    error,
    refetch: fetchLimits,
  };
}
