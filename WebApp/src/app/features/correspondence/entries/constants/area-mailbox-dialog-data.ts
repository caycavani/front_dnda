import { Correspondence } from "../domain/entities/correspondence.entity";

export type DialogMode = 'create' | 'edit';

export interface CorrespondenceDialogData {
  mode: DialogMode;
  correspondence?: Correspondence;
}
