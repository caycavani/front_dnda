export const correspondenceFilterConfig = {
  id: true,
  code: true,
} as const;

export type CorrespondenceAreaMailFilterField = keyof typeof correspondenceFilterConfig;

