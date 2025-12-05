import { VALIDATION_MESSAGES } from '../../../../shared/validators/validation-messages.const';

export const REGISTER_VALIDATION_MESSAGES = {
  userName: {
    required: 'El nombre de usuario es requerido',
    minlength: (error: any) => `Mínimo ${error.requiredLength} caracteres para el usuario`,
    maxlength: 'Usuario demasiado largo',
  },
  password: {
    required: 'La contraseña es requerida',
    minlength: (error: any) =>
      `La contraseña debe tener al menos ${error.requiredLength} caracteres`,
    pattern: 'Debe contener letras y números',
  },

  // Registro
  email: {
    required: VALIDATION_MESSAGES.generic.required,
    email: VALIDATION_MESSAGES.generic.email,
  },
} as const;
