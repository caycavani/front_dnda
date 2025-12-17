import { VALIDATION_MESSAGES } from '../../../../shared/validators/validation-messages.const';

export const AUTH_VALIDATION_MESSAGES = {
  firstName: {
    required: 'El nombre completo es requerido',
    minlength: (error: any) => `Mínimo ${error.requiredLength} caracteres para el nombre completo`,
    maxlength: 'Nombre demasiado largo',
  },
  lastName: {
    required: 'El primer apellido es requerido',
    minlength: (error: any) => `Mínimo ${error.requiredLength} caracteres para el primer apellido`,
    maxlength: 'Apellido demasiado largo',
  },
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
  countryId: {
    required: 'El país es requerido',
  },
  dependencyId: {
    required: 'La dependencia es requerida',
  },
  email: {
    required: VALIDATION_MESSAGES.generic.required,
    email: VALIDATION_MESSAGES.generic.email,
  },
} as const;
