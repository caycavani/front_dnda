export const PERMISSIONS = {
  SECURITY: {
    VIEW_ROLES: 'security.roles.view',
    VIEW_USERS: 'security.users.view',
    VIEW_MODULES: 'security.modules.view',
    VIEW_PERMISSIONS: 'security.permissions.view',
  },

  ADMIN: {
    VIEW_COUNTRIES: 'admin.countries.view',
    VIEW_DEPARTMENTS: 'admin.departments.view',
    VIEW_MUNICIPALITIES: 'admin.municipalities.view',
  },

  CORRESPONDENCE: {
    VIEW: 'correspondence.view',
    VIEW_MYBOX: 'correspondence.mybox.view',
  },

  REPORTS: {
    VIEW: 'reports.view',
    VIEW_GRAPH: 'reports.graph.view',
  },
} as const;
