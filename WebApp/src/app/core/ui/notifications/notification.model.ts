export type NotificationType = 'success' | 'error' | 'info' | 'warning';
export type NotificationVertical = 'top' | 'bottom';
export type NotificationHorizontal = 'left' | 'center' | 'right';

/**
 * Representa una notificación mostrada al usuario.
 */
export interface Notification {
  /**
   * Tipo de notificación (success, error, warning, info).
   * Define el estilo visual del snackbar.
   */
  type: NotificationType;

  /**
   * Clave de traducción o mensaje principal a mostrar.
   */
  message: string;

  /**
   * Texto adicional opcional que complementa el mensaje.
   */
  detail?: string | null;

  /**
   * Posición vertical del snackbar.
   * Por defecto: 'top'
   */
  vertical?: NotificationVertical;

  /**
   * Posición horizontal del snackbar.
   * Por defecto: 'right'
   */
  horizontal?: NotificationHorizontal;

  /**
   * Duración en milisegundos antes de que se cierre automáticamente.
   * Usa 0 para que no se cierre.
   * Por defecto: 5000 ms
   */
  duration?: number;
}
