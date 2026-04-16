import { Injectable } from '@angular/core';
import { ZebraDevice, ZebraPrinterRepository } from '../../domain/repositories/zebra-printer.repository';

interface BrowserPrintDevice {
  name: string;
  uid: string;
  send: (
    data: string,
    success: () => void,
    error: (err: unknown) => void,
  ) => void;
}

declare const BrowserPrint: {
  getLocalDevices: (
    success: (devices: BrowserPrintDevice[]) => void,
    error: (err: unknown) => void,
    type?: string,
  ) => void;
  getDefaultDevice: (
    type: string,
    success: (device: BrowserPrintDevice | null) => void,
    error: (err: unknown) => void,
  ) => void;
};

@Injectable()
export class BrowserPrintZebraRepository implements ZebraPrinterRepository {
  private readonly deviceCache = new Map<string, BrowserPrintDevice>();

  async getDefaultDevice(): Promise<ZebraDevice | null> {
    if (typeof BrowserPrint === 'undefined') {
      throw new Error('ZEBRA_BROWSER_PRINT_UNAVAILABLE');
    }

    return new Promise((resolve, reject) => {
      BrowserPrint.getDefaultDevice(
        'printer',
        (device: BrowserPrintDevice | null) => {
          if (device) {
            this.deviceCache.set(device.uid, device);
          }
          resolve(device ? { name: device.name, uid: device.uid } : null);
        },
        (error: unknown) => reject(this.toRepositoryError(error, 'ZEBRA_PRINTER_NOT_FOUND')),
      );
    });
  }

  async getDevices(): Promise<ZebraDevice[]> {
    if (typeof BrowserPrint === 'undefined') {
      throw new Error('ZEBRA_BROWSER_PRINT_UNAVAILABLE');
    }

    return new Promise((resolve, reject) => {
      BrowserPrint.getLocalDevices(
        (devices: BrowserPrintDevice[]) => {
          this.deviceCache.clear();
          for (const device of devices) {
            this.deviceCache.set(device.uid, device);
          }
          resolve(devices.map((d) => ({ name: d.name, uid: d.uid })));
        },
        (error: unknown) => reject(this.toRepositoryError(error, 'ZEBRA_PRINTER_NOT_FOUND')),
        'printer',
      );
    });
  }

  async printToDevice(deviceUid: string, data: string): Promise<void> {
    const device = this.deviceCache.get(deviceUid);
    if (!device) {
      throw new Error('ZEBRA_PRINTER_NOT_FOUND');
    }
    return this.enviar(device, data);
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
    if (error instanceof Error) return error;
    if (typeof error === 'string' && error.trim().length > 0) return new Error(error);
    return new Error(fallbackCode);
  }
}
