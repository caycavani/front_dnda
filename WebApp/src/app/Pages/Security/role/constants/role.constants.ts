export const roleFilterConfig = {
  id: true,
  role: true,
} as const;

export type RoleFilterField = keyof typeof roleFilterConfig;

