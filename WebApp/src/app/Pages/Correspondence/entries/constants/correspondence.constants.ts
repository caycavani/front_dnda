export const correspondenceFilterConfig = {
  id: true,
  code: true,
} as const;

export type CorrespondenceFilterField = keyof typeof correspondenceFilterConfig;

