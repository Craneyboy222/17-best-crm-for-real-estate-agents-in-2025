import sharp from 'sharp';

export function resizeImage(buffer: Buffer, width: number, height: number): Promise<Buffer> {
  return sharp(buffer).resize(width, height).toBuffer();
}

export function convertImageFormat(buffer: Buffer, format: string): Promise<Buffer> {
  return sharp(buffer).toFormat(format).toBuffer();
}