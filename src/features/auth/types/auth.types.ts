export type User = {
  uid: string;
  email: string | null;
  displayName: string | null;
  emailVerified: boolean;
} | null;

export type UserLimitsAndUsage = {
  genNum: number;
  depNum: number;
  genLimit: number;
  depLimit: number;
  messageNum: number;
  messageLimit: number;

  gen_num: number;
  dep_num: number;
  gen_limit: number;
  dep_limit: number;
  message_num: number;
  message_limit: number;
};
