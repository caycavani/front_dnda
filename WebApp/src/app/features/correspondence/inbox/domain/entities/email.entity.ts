export interface Email {
  id:               string;
  subject:          string;
  from:             string;
  fromName:         string;
  hasAttachments:   boolean;
  receivedDateTime: Date;
  body:             string;
}
