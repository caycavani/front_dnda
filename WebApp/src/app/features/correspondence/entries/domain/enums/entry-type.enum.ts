export const ENTRY_TYPE = {
  Internal: 1,
  External: 2,
} as const;

export type EntryType =
  typeof ENTRY_TYPE[keyof typeof ENTRY_TYPE];