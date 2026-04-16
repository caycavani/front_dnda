export const APP_ROUTES = {
  SECURITY: {
    USERS: '/DNDA/Security/Users',
    ROLES: '/DNDA/Security/Roles',
    MODULES: '/DNDA/Security/Modules',
    PERMISSIONS: '/DNDA/Security/Permissions',
  },
  CORRESPONDENCE: {
    ENTRY:             '/DNDA/Correspondence/entries',
    STATUS:            '/DNDA/Correspondence/entries/status',
    VALIDATION:        '/DNDA/Correspondence/validation',
    MY_MAILBOX:        '/DNDA/Correspondence/mi-bandeja',
    INBOX:             '/DNDA/Correspondence/inbox',
  },
  CATALOGS: {
    COUNTRIES:      '/DNDA/Catalogs/countries',
    DEPARTAMENTS:   '/DNDA/Catalogs/departaments',
    MUNICIPALITIES: '/DNDA/Catalogs/municipalities',
  },
} as const;
