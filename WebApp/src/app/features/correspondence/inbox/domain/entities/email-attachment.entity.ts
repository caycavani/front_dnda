export interface EmailAttachment {
  id:          string;
  name:        string;
  contentType: string;
  /** Size in bytes. Use (size / 1048576).toFixed(2) + ' MB' to display in UI. */
  size:        number;
}
