export class Attachment {
  constructor(
    public readonly file: File,
    public readonly folios: number,
  ) {}

  get name(): string {
    return this.file.name;
  }

  get sizeInMB(): number {
    return this.file.size / (1024 * 1024);
  }

  get mimeType(): string {
    return this.file.type;
  }
}
