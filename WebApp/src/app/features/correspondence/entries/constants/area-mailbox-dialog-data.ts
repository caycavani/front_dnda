import { CorrespondenceModel } from "../models/area-mailbox.moodel";

export type DialogMode = 'create' | 'edit';

export interface CorrespondenceDialogData {
  mode: DialogMode;
  correspondence?: CorrespondenceModel;
}
