export const CORRESPONDENCE_VALIDATION_MESSAGES = {
  correspondenceType: {
    required: 'El tipo de correspondencia es requerido',
  },

  sender: {
    required: 'El remitente es requerido',
  },

  dependency: {
    required: 'La dependencia es requerida',
  },

  processType: {
    required: 'El tipo de proceso es requerido',
  },

  folios: {
    required: 'La cantidad de folios es requerida',
  },

  annexes: {
    required: 'La cantidad de anexos es requerida',
  },

  subject: {
    required: 'El asunto es requerido',
    minlength: (error: any) => `El asunto debe tener mínimo ${error.requiredLength} caracteres`,
    maxlength: (error: any) => `El asunto no puede superar los ${error.requiredLength} caracteres`,
  },

  observations: {
    required: 'Las observaciones son requeridas',
    minlength: (error: any) =>
      `Las observaciones deben tener mínimo ${error.requiredLength} caracteres`,
    maxlength: (error: any) =>
      `Las observaciones no pueden superar los ${error.requiredLength} caracteres`,
  },

  hasExtensionDays: {
    required: 'Debe indicar si tiene días de extensión',
  },

  extensionDays: {
    required: 'Debe indicar la cantidad de días de extensión',
  },

  entryType: {
    required: 'El tipo de entrada es requerido',
  },

  file: {
    required: 'Debe adjuntar un archivo',
  },
} as const;
