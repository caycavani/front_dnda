import { CorrespondenceModel } from "../models/entries-status.model";

export type DialogMode = 'create' | 'edit' | 'as';

export interface CorrespondenceDialogData {
  mode: DialogMode;
  correspondence?: CorrespondenceModel;
}
