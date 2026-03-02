import { Correspondence } from "app/features/correspondence/entries/domain/entities/correspondence.entity";

export type DialogMode = 'create' | 'edit';

export interface CorrespondenceDialogData {
  mode: DialogMode;
  correspondence?: Correspondence;
}
