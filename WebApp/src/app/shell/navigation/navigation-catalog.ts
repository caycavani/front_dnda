import { APP_ROUTES } from 'app/core/config/app-routes.constants';
import { PERMISSIONS } from 'app/core/session/domain/authorization/permission-catalog';

export interface NavCatalogItem {
  label: string;
  icon: string;
  route?: string;
  permission?: string;
  children?: NavCatalogItem[];
}

export const NAV_CATALOG: NavCatalogItem[] = [
  {
    label: 'Seguridad',
    icon: 'fa fa-lock',
    children: [
      {
        label: 'Usuarios',
        icon: 'fa fa-users',
        route: APP_ROUTES.SECURITY.USERS,
        permission: PERMISSIONS.SECURITY.VIEW_USERS,
      },
      {
        label: 'Roles',
        icon: 'fa fa-shield',
        route: APP_ROUTES.SECURITY.ROLES,
        permission: PERMISSIONS.SECURITY.VIEW_ROLES,
      },
      {
        label: 'Módulos',
        icon: 'fa fa-cubes',
        route: APP_ROUTES.SECURITY.MODULES,
        permission: PERMISSIONS.SECURITY.VIEW_MODULES,
      },
      {
        label: 'Permisos',
        icon: 'fa fa-key',
        route: APP_ROUTES.SECURITY.PERMISSIONS,
        permission: PERMISSIONS.SECURITY.VIEW_PERMISSIONS,
      },
    ],
  },
  {
    label: 'Catálogos',
    icon: 'fa fa-book',
    children: [
      {
        label: 'Países',
        icon: 'fa fa-globe',
        route: APP_ROUTES.CATALOGS.COUNTRIES,
      },
      {
        label: 'Departamentos',
        icon: 'fa fa-map-marker',
        route: APP_ROUTES.CATALOGS.DEPARTAMENTS,
      },
      {
        label: 'Municipios',
        icon: 'fa fa-map-pin',
        route: APP_ROUTES.CATALOGS.MUNICIPALITIES,
      },
    ],
  },
  {
    label: 'Correspondencia',
    icon: 'fa fa-envelope',
    children: [
      {
        label: 'Entradas',
        icon: 'fa fa-file',
        route: APP_ROUTES.CORRESPONDENCE.ENTRY,
        permission: PERMISSIONS.CORRESPONDENCE.VIEW,
      },
      {
        label: 'Validación',
        icon: 'fa fa-check-circle',
        route: APP_ROUTES.CORRESPONDENCE.VALIDATION,
        permission: PERMISSIONS.CORRESPONDENCE.VALIDATE,
      },
      {
        label: 'Reparto de Área',
        icon: 'fa fa-users',
        route: APP_ROUTES.CORRESPONDENCE.AREA_DISPATCH,
        permission: PERMISSIONS.CORRESPONDENCE.AREA_DISPATCH,
      },
      {
        label: 'Mi Bandeja',
        icon: 'fa fa-inbox',
        route: APP_ROUTES.CORRESPONDENCE.MY_MAILBOX,
        permission: PERMISSIONS.CORRESPONDENCE.MY_MAILBOX,
      },
      {
        label: 'Reparto Externo',
        icon: 'fa fa-share-alt',
        route: APP_ROUTES.CORRESPONDENCE.EXTERNAL_DISPATCH,
        permission: PERMISSIONS.CORRESPONDENCE.EXTERNAL_DISPATCH,
      },
      {
        label:      'Bandeja de correo',
        icon:       'fa fa-envelope-o',
        route:      APP_ROUTES.CORRESPONDENCE.INBOX,
        permission: PERMISSIONS.CORRESPONDENCE.VIEW,
      },
    ],
  },
];
