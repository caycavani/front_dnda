import { Injectable } from '@angular/core';
import { Correspondence } from '../../domain/entities/correspondence.entity';

@Injectable()
export class PrintCorrespondenceStickerUseCase {
  execute(correspondence: Correspondence): void {
    if (!correspondence.id) {
      throw new Error('CORRESPONDENCE_ID_REQUIRED');
    }

    const createdDate = this.toDate(correspondence.createdDate);
    const radicationCode = correspondence.radicationCode;
    const fechaFormateada = this.formatearFecha(createdDate);
    const horaFormateada = this.formatearHora(createdDate);
    const dependenciaLimpia = this.limpiarTexto(correspondence.destinationDependencyName);
    const telefono = '601 7868220';
    const folios = '0';

    console.log('[Impresión sticker]', {
      radicationCode,
      fecha: fechaFormateada,
      hora: horaFormateada,
      dependencia: dependenciaLimpia,
      telefono,
      folios,
    });

    const html = this.buildHtml({ radicationCode, fechaFormateada, horaFormateada, dependenciaLimpia, telefono, folios });

    const iframe = document.createElement('iframe');
    iframe.style.cssText = 'position:fixed;top:0;left:0;width:0;height:0;border:none;visibility:hidden;';
    iframe.srcdoc = html;

    iframe.onload = () => {
      const iframeWindow = iframe.contentWindow;
      if (!iframeWindow) {
        document.body.removeChild(iframe);
        return;
      }
      iframeWindow.focus();
      iframeWindow.onafterprint = () => document.body.removeChild(iframe);
      iframeWindow.print();
    };

    document.body.appendChild(iframe);
  }

  private toDate(value: Date | string): Date {
    const date = value instanceof Date ? value : new Date(value);

    if (Number.isNaN(date.getTime())) {
      throw new Error('CORRESPONDENCE_CREATED_DATE_INVALID');
    }

    return date;
  }

  private limpiarTexto(texto: string): string {
    return texto
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/\u00f1/g, 'n')
      .replace(/\u00d1/g, 'N');
  }

  private formatearHora(fecha: Date): string {
    let horas = fecha.getHours();
    const minutos = fecha.getMinutes();
    const ampm = horas >= 12 ? 'PM' : 'AM';

    horas %= 12;
    horas = horas === 0 ? 12 : horas;

    return `${String(horas).padStart(2, '0')}:${String(minutos).padStart(2, '0')} ${ampm}`;
  }

  private formatearFecha(fecha: Date): string {
    const anio = fecha.getFullYear();
    const mes = String(fecha.getMonth() + 1).padStart(2, '0');
    const dia = String(fecha.getDate()).padStart(2, '0');

    return `${dia}/${mes}/${anio}`;
  }

  private buildHtml(params: StickerParams): string {
    const { radicationCode, fechaFormateada, horaFormateada, dependenciaLimpia, telefono, folios } = params;

    return `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <style>
    * { margin: 0; padding: 0; box-sizing: border-box; }
    body { font-family: Arial, sans-serif; font-size: 11px; }
    .sticker {
      width: 10cm;
      padding: 6px 8px;
      border: 1px solid #000;
    }
    .sticker__title {
      font-size: 10px;
      font-weight: bold;
      text-align: center;
      margin-bottom: 6px;
      border-bottom: 1px solid #000;
      padding-bottom: 4px;
    }
    .sticker__row {
      display: flex;
      margin-bottom: 4px;
    }
    .sticker__label {
      font-weight: bold;
      min-width: 90px;
    }
    .sticker__value { flex: 1; }
    .sticker__row--inline { gap: 16px; }
    @media print {
      body { margin: 0; }
      .sticker { border: 1px solid #000; }
    }
  </style>
</head>
<body>
  <div class="sticker">
    <div class="sticker__title">DIRECCION NACIONAL DE DERECHO DE AUTOR</div>
    <div class="sticker__row">
      <span class="sticker__label">NO. RADICADO:</span>
      <span class="sticker__value">${radicationCode}</span>
    </div>
    <div class="sticker__row sticker__row--inline">
      <span class="sticker__label">FECHA:</span>
      <span class="sticker__value">${fechaFormateada} ${horaFormateada}</span>
    </div>
    <div class="sticker__row">
      <span class="sticker__label">DEPENDENCIA:</span>
      <span class="sticker__value">${dependenciaLimpia}</span>
    </div>
    <div class="sticker__row sticker__row--inline">
      <span class="sticker__label">TELEFONO:</span>
      <span class="sticker__value">${telefono}</span>
      <span class="sticker__label">FOLIOS:</span>
      <span class="sticker__value">${folios}</span>
    </div>
  </div>
</body>
</html>`;
  }
}

interface StickerParams {
  dependenciaLimpia: string;
  fechaFormateada: string;
  folios: string;
  horaFormateada: string;
  radicationCode: string;
  telefono: string;
}
