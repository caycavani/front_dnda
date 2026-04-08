export const correspondenceFilterConfig = {
  id: true,
  code: true,
} as const;

export type CorrespondenceStatusFilterField = keyof typeof correspondenceFilterConfig;

