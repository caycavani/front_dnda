
export const CORRESPONDENCE_VALIDATION_MESSAGES = {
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

} as const;
