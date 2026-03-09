export type NotificationType = 'success' | 'error' | 'info' | 'warning';
export type NotificationVertical = 'top' | 'bottom';
export type NotificationHorizontal = 'left' | 'center' | 'right';

export interface Notification {
  type: NotificationType;
  message: string;
  detail?: string | null;
  vertical?: NotificationVertical;
  horizontal?: NotificationHorizontal;
}
