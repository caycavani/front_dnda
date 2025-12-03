export const VALIDATION_MESSAGES = {
  // Genéricos (reutilizables en toda la app)
  generic: {
    required: 'Este campo es requerido',
    email: 'Debe ser un correo electrónico válido',
    minlength: (error: any) =>
      `Mínimo ${error.requiredLength} caracteres (actual: ${error.actualLength})`,
    maxlength: (error: any) =>
      `Máximo ${error.requiredLength} caracteres (actual: ${error.actualLength})`,
    pattern: 'Formato inválido',
    min: (error: any) => `Valor mínimo: ${error.min}`,
    max: (error: any) => `Valor máximo: ${error.max}`,
  },

  numeric: {
    integer: 'Debe ser un número entero',
    decimal: 'Máximo 2 decimales permitidos',
    positive: 'Debe ser un número positivo',
  },

  formats: {
    phone: 'Formato: +XX XXX XXX XXX',
    document: 'Formato: XX.XXX.XXX-X',
    date: 'Formato: DD/MM/AAAA',
  },
} as const;
