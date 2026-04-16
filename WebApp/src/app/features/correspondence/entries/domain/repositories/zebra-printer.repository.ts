export abstract class ZebraPrinterRepository {
  abstract print(data: string): Promise<void>;
}
