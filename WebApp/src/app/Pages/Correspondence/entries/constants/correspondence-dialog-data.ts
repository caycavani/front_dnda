import { CorrespondenceModel } from "../models/correspondence.moodel";

export type DialogMode = 'create' | 'edit';

export interface CorrespondenceDialogData {
  mode: DialogMode;
  correspondence?: CorrespondenceModel;
}
