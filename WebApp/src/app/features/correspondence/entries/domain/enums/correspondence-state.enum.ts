export const CORRESPONDENCE_STATE = {
  Active: 1,
  Expired: 2,
  Finished: 3,
} as const;

export type CorrespondenceState = (typeof CORRESPONDENCE_STATE)[keyof typeof CORRESPONDENCE_STATE];
