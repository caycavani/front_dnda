export interface TableAction<T = any> {
  label: string;
  icon: string;
  actionType?: 'view' | 'edit' | 'delete';
  handler: (item: T) => void;
  visible?: (item: T) => boolean;
  disabled?: (item: T) => boolean;
}

export interface TableColumn<T = any> {
  key: string;
  label: string;
  type?: 'text' | 'date' | 'badge' | 'sla' | 'code';
  dateFormat?: string;
  badgeClass?: (item: T) => string;
  valueMap?: Record<string, string>;
}

export interface HeaderAction {
  label: string;
  icon?: string;
  type: 'primary' | 'secondary' | 'success' | 'danger';
  handler: () => void;
  visible?: () => boolean;
  disabled?: () => boolean;
}

export interface ExpandField {
  label: string;
  value: string;
}

export interface TableConfig<T = any> {
  columns: TableColumn<T>[];
  actions: TableAction<T>[];
  headerActions: HeaderAction[];
  showCheckbox?: boolean;
  showExpand?: boolean;
  expandContent?: (item: T) => ExpandField[];
}
