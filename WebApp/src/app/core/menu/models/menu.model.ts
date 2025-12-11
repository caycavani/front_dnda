export interface MenuItem {
  label: string;
  icon?: string;
  required?: string[];
  route?: string;
  children?: MenuItem[];
}
