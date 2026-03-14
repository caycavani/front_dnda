export function extractHttpError(error: any): string | null {
  if (!error) return null;
  if (error.status === 0) return 'No se pudo conectar con el servidor.';
  if (typeof error.error === 'string') return error.error;
  if (error.error?.Messages) return error.error.Messages;
  if (error.message) return error.message;
  return null;
}
