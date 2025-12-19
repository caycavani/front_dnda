export const userFilterConfig = {
  id: true,
  username: true,
  email: true,
  fullname: true,
  status: true,
} as const;

export type UserFilterField = keyof typeof userFilterConfig;

