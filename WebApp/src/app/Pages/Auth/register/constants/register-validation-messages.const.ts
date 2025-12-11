import { VALIDATION_MESSAGES } from '../../../../shared/validators/validation-messages.const';

export const REGISTER_VALIDATION_MESSAGES = {
  firstName: {
    required: 'El primer nombre es requerido',
    minlength: (error: any) => `Mínimo ${error.requiredLength} caracteres para el nombre`,
    maxlength: 'Nombre demasiado largo',
  },
  secondName: {
    minlength: (error: any) => `Mínimo ${error.requiredLength} caracteres para el nombre`,
    maxlength: 'Segundo nombre demasiado largo',
  },
  lastName: {
    required: 'El apellido es requerido',
    minlength: (error: any) => `E debe tener al menos ${error.requiredLength} caracteres`,
    maxlength: 'Apellido demasiado largo',
  },
  secondLastName: {
    required: 'La contraseña es requerida',
    minlength: (error: any) =>
      `La contraseña debe tener al menos ${error.requiredLength} caracteres`,
    maxlength: 'Segundo apellido demasiado largo',
  },
  username: {
    required: 'El usuario es requerido.',
    minlength: (error: any) => `El usuario debe tener al menos ${error.requiredLength} caracteres`,
    maxlength: 'Usuario demasiado largo',
  },
  password: {
    required: 'La clave es requerida.',
    minlength: (error: any) => `La clave debe tener al menos ${error.requiredLength} caracteres`,
    maxlength: 'Clave demasiado largo',
  },
  confirmPassword: {
    required: 'La clave repetida es requerida.',
    minlength: (error: any) =>
      `La clave repetida debe tener al menos ${error.requiredLength} caracteres`,
    maxlength: 'Clave repetida demasiado largo',
  },
  countryId: {
    required: 'El país es requerido.',
    minlength: (error: any) => `El país debe tener al menos ${error.requiredLength} caracteres`,
    maxlength: 'País demasiado largo',
  },
  dependencyId: {
    required: 'La dependencia es requerida.',
    minlength: (error: any) =>
      `La dependencia debe tener al menos ${error.requiredLength} caracteres`,
    maxlength: 'Dependencia demasiado largo',
  },
  email: {
    required: VALIDATION_MESSAGES.generic.required,
    email: VALIDATION_MESSAGES.generic.email,
    minlength: (error: any) => `El email debe tener al menos ${error.requiredLength} caracteres`,
    maxlength: 'Email demasiado largo',
  },
} as const;
