import { MatPaginatorIntl } from '@angular/material/paginator';

export function CustomPaginator() {
  const intl = new MatPaginatorIntl();

  intl.itemsPerPageLabel = 'Elementos por página:';
  intl.nextPageLabel = 'Siguiente página';
  intl.previousPageLabel = 'Página anterior';
  intl.firstPageLabel = 'Primera página';
  intl.lastPageLabel = 'Última página';

  // Personalizar "1 – 3 de 3 usuarios"
  intl.getRangeLabel = (page: number, pageSize: number, length: number) => {
    if (length === 0 || pageSize === 0) {
      return `0 de ${length} elementos`;
    }

    const start = page * pageSize;
    const end = Math.min(start + pageSize, length);

    return `${start + 1} – ${end} de ${length} elementos`;
  };

  return intl;
}
