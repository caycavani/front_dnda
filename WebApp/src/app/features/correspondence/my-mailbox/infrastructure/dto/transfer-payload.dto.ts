export interface TransferPayload {
  correspondenceIds: number[];
  toUserId: number;
  comments: string;
  fromDependencyId: number;
  toDependencyId: number;
}
