import { inject, Injectable } from '@angular/core';
import { ZebraDevice, ZebraPrinterRepository } from '../../domain/repositories/zebra-printer.repository';

@Injectable()
export class GetZebraPrintersUseCase {
  private readonly repository = inject(ZebraPrinterRepository);

  async execute(): Promise<ZebraDevice[]> {
    return this.repository.getDevices();
  }

  async executeDefault(): Promise<ZebraDevice | null> {
    return this.repository.getDefaultDevice();
  }
}
