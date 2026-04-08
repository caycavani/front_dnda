export const APP_ROUTES = {
  SECURITY: {
    USERS: '/DNDA/Security/Users',
    ROLES: '/DNDA/Security/Roles',
    MODULES: '/DNDA/Security/Modules',
    PERMISSIONS: '/DNDA/Security/Permissions',
  },
  CORRESPONDENCE: {
    ENTRY: '/DNDA/Correspondence/entries',
    AREAMAILBOX: '/DNDA/Correspondence/entries/area-mailbox',
    STATUS: '/DNDA/Correspondence/entries/status',
  },
} as const;
