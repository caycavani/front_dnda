export class Attachment {
  constructor(
    public readonly file?: File,
    public readonly folios?: number,
    public readonly documentType?: string,
    public readonly contentType?: string,
    public readonly documentName?: string,
    public readonly size?: string,
    public readonly url?: string,
  ) {}

  get name(): string | undefined {
    return this.file?.name;
  }

  get sizeInMB(): number | undefined {
    return this.file ? this.file.size / (1024 * 1024) : undefined;
  }

  get mimeType(): string | undefined {
    return this.file?.type;
  }
}
