// API responds in PascalCase
export interface EmailResponseDto {
  Id:               string;
  Subject:          string;
  From:             string;
  FromName:         string;
  HasAttachments:   boolean;
  ReceivedDateTime: string;  // ISO string
  Body:             string;  // Raw HTML
}
