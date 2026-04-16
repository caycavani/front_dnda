export const PERMISSIONS = {
  SECURITY: {
    VIEW_ROLES: 'ROLGETALL',
    VIEW_USERS: 'USEGETALL',
    VIEW_MODULES: 'MODGETALL',
    VIEW_PERMISSIONS: 'PERGETALL',
  },
  ADMIN: {
    VIEW_COUNTRIES: 'ADMIN_COUNTRY_FIND_ALL',
    VIEW_DEPARTMENTS: 'ADMIN_DEPARTAMENT_FIND_ALL',
    VIEW_MUNICIPALITIES: 'ADMIN_MUNICIPALITY_FIND_ALL',
  },
  CORRESPONDENCE: {
    VIEW: 'CORRGETALL',
    VIEW_MYBOX: 'CORR_MYBOX_FIND_ALL',
    VALIDATE: 'CORVALIDATE',
    // Legacy — kept for backward compatibility; do not use as route guard
    ASSIGN: 'CORASSIGN',
    MY_MAILBOX: 'CORMAILBOX',
    // --- Reparto de área ---
    // TODO: confirm code with backend; placeholder until formally defined
    AREA_DISPATCH: 'CORAREADISP',
    // --- Mi Bandeja actions ---
    // TODO: confirm codes with backend; placeholders until formally defined
    TRANSFER: 'CORTRANSFER',
    GIVE_OUTPUT: 'CORSALIDA',
    // --- Reparto externo ---
    // TODO: confirm code with backend; placeholder until formally defined
    EXTERNAL_DISPATCH: 'COREXTDISP',
  },
  REPORTS: {
    VIEW: 'REPORT_VIEW',
    VIEW_GRAPH: 'REPORT_GRAPH_VIEW',
  },
} as const;
