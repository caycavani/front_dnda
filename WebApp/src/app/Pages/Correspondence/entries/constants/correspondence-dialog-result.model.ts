import { CorrespondenceModel } from '../models/correspondence.moodel';

export interface CorrespondenceDialogResult {
  data?: CorrespondenceModel | string;
  error?: any;
}
