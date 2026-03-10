export function extractHttpError(error: any): string | null {
  if (!error) return null;
  if (typeof error.error === 'string') return error.error;
  if (error.error?.Messages) return error.error.Messages;
  if (error.message) return error.message;
  return null;
}
