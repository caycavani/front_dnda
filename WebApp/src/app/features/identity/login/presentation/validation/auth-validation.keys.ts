export const AUTH_VALIDATION_KEYS = {
  firstName: {
    required: 'auth.validation.firstName.required',
    minlength: 'auth.validation.firstName.minlength',
    maxlength: 'auth.validation.firstName.maxlength',
  },
  lastName: {
    required: 'auth.validation.lastName.required',
    minlength: 'auth.validation.lastName.minlength',
    maxlength: 'auth.validation.lastName.maxlength',
  },
  userName: {
    required: 'auth.validation.userName.required',
    minlength: 'auth.validation.userName.minlength',
    maxlength: 'auth.validation.userName.maxlength',
  },
  password: {
    required: 'auth.validation.password.required',
    minlength: 'auth.validation.password.minlength',
    pattern: 'auth.validation.password.pattern',
  },
  countryId: {
    required: 'auth.validation.countryId.required',
  },
  dependencyId: {
    required: 'auth.validation.dependencyId.required',
  },
  email: {
    required: 'auth.validation.email.required',
    email: 'auth.validation.email.email',
  },
} as const;
