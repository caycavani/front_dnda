export interface ZebraDevice {
  name: string;
  uid: string;
}

export abstract class ZebraPrinterRepository {
  abstract getDevices(): Promise<ZebraDevice[]>;
  abstract getDefaultDevice(): Promise<ZebraDevice | null>;
  abstract printToDevice(deviceUid: string, data: string): Promise<void>;
}
