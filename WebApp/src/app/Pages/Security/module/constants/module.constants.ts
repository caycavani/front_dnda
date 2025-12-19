export const moduleFilterConfig = {
  id: true,
  name: true,
} as const;

export type ModulessionFilterField = keyof typeof moduleFilterConfig;
