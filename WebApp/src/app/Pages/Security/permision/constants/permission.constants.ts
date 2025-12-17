export const permissionFilterConfig = {
  id: true,
  permissionName: true,
  httpMethod: true,
} as const;

export type PermissionFilterField = keyof typeof permissionFilterConfig;
