import { Injectable } from '@angular/core';
import { ZebraPrinterRepository } from '../../domain/repositories/zebra-printer.repository';

interface BrowserPrintDevice {
  send: (
    data: string,
    success: () => void,
    error: (err: unknown) => void
  ) => void;
}

declare const BrowserPrint: {
  getDefaultDevice: (
    type: string,
    success: (device: BrowserPrintDevice | null) => void,
    error: (err: unknown) => void
  ) => void;
};

@Injectable()
export class BrowserPrintZebraRepository implements ZebraPrinterRepository {
  async print(data: string): Promise<void> {
    const printer = await this.obtenerImpresora();
    await this.enviar(printer, data);
  }

  private obtenerImpresora(): Promise<BrowserPrintDevice> {
    if (typeof BrowserPrint === 'undefined') {
      throw new Error('ZEBRA_BROWSER_PRINT_UNAVAILABLE');
    }

    return new Promise((resolve, reject) => {
      BrowserPrint.getDefaultDevice(
        'printer',
        (device: BrowserPrintDevice | null) => {
          if (!device) {
            reject(new Error('ZEBRA_PRINTER_NOT_FOUND'));
            return;
          }

          resolve(device);
        },
        (error: unknown) => {
          reject(this.toRepositoryError(error, 'ZEBRA_PRINTER_NOT_FOUND'));
        },
      );
    });
  }

  private enviar(printer: BrowserPrintDevice, data: string): Promise<void> {
    return new Promise((resolve, reject) => {
      printer.send(
        data,
        () => resolve(),
        (error: unknown) => reject(this.toRepositoryError(error, 'ZEBRA_PRINT_FAILED')),
      );
    });
  }

  private toRepositoryError(error: unknown, fallbackCode: string): Error {
    if (error instanceof Error) {
      return error;
    }

    if (typeof error === 'string' && error.trim().length > 0) {
      return new Error(error);
    }

    return new Error(fallbackCode);
  }
}
