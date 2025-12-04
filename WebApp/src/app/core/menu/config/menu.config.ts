import { PERMISSIONS } from '../../constants/permissions';
import { MenuItem } from '../models/menu.model';

export const MENU_CONFIG: MenuItem[] = [
  // === SEGURIDAD ===
  {
    label: 'Seguridad',
    icon: 'fa fa-dashboard',
    children: [
      {
        label: 'Listado Permisos',
        route: '/DNDA/Secure/permision',
        required: [PERMISSIONS.SECURITY.PERMISSION_FIND_ALL],
      },
      {
        label: 'Gestión Módulos',
        route: '/DNDA/Secure/module',
        required: [PERMISSIONS.SECURITY.MODULE_FIND_ALL],
      },
      {
        label: 'Gestión Roles',
        route: '/DNDA/Secure/role',
        required: [PERMISSIONS.SECURITY.ROLE_FIND_ALL],
      },
      {
        label: 'Gestión Usuarios',
        route: '/DNDA/Secure/user',
        required: [PERMISSIONS.SECURITY.USER_FIND_ALL],
      },
    ],
  },

  // === ADMINISTRACIÓN ===
  {
    label: 'Administración',
    icon: 'fa fa-dashboard',
    children: [
      {
        label: 'Gestión Paises',
        route: '/DNDA/Admin/country',
        required: [PERMISSIONS.ADMIN.COUNTRY_FIND_ALL],
      },
      {
        label: 'Gestión Nacionalidades',
        route: '/DNDA/Admin/nationality',
        required: [PERMISSIONS.ADMIN.NATIONALITY_FIND_ALL],
      },
      {
        label: 'Gestión Departamentos',
        route: '/DNDA/Admin/departament',
        required: [PERMISSIONS.ADMIN.DEPARTAMENT_FIND_ALL],
      },
      {
        label: 'Gestión Municipios',
        route: '/DNDA/Admin/municipality',
        required: [PERMISSIONS.ADMIN.MUNICIPALITY_FIND_ALL],
      },
    ],
  },

  // === CORRESPONDENCIA ===
  {
    label: 'Correspondencia',
    icon: 'fa fa-share',
    children: [
      {
        label: 'Entradas',
        route: '/DNDA/Correspondence/entries',
        required: [PERMISSIONS.CORRESPONDENCE.ENTRIES_FIND_ALL],
      },
      {
        label: 'Mi Buzón',
        route: '/DNDA/Correspondence/mybox',
        required: [PERMISSIONS.CORRESPONDENCE.MYBOX_FIND_ALL],
      },
    ],
  },

  // === REPORTES ===
  {
    label: 'Reportes',
    icon: 'fa fa-dashboard',
    children: [
      {
        label: 'Por Dependencia',
        route: '/DNDA/Reports/dep',
        required: [PERMISSIONS.REPORTS.VIEW],
      },
      { label: 'Por Usuario', route: '/DNDA/Reports/user', required: [PERMISSIONS.REPORTS.VIEW] },
    ],
  },

  // === REPORTES GRAFICOS ===
  {
    label: 'Reportes Gráficos',
    icon: 'fa fa-dashboard',
    children: [
      {
        label: 'Por Dependencia',
        route: '/DNDA/Graph/dep',
        required: [PERMISSIONS.REPORTS.GRAPH_VIEW],
      },
      {
        label: 'Por Usuario',
        route: '/DNDA/Graph/user',
        required: [PERMISSIONS.REPORTS.GRAPH_VIEW],
      },
    ],
  },
];
