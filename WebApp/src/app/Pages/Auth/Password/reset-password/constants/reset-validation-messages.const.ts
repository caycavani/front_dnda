export const RESET_VALIDATION_MESSAGES = {
  newPassword: {
    required: 'La nueva clave es requerida.',
    minlength: (error: any) =>
      `La nueva clave debe tener al menos ${error.requiredLength} caracteres`,
    maxlength: 'Clave demasiado largo',
  },
  confirmPassword: {
    required: 'La clave repetida es requerida.',
    minlength: (error: any) =>
      `La clave repetida debe tener al menos ${error.requiredLength} caracteres`,
    maxlength: 'Clave repetida demasiado largo',
  },
} as const;
