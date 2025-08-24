/* Image utilities */

import sharp from 'sharp';

export async function resizeImage(buffer: Buffer, width: number, height: number): Promise<Buffer> {
  return sharp(buffer).resize(width, height).toBuffer();
}

export async function convertToFormat(buffer: Buffer, format: 'jpeg' | 'png'): Promise<Buffer> {
  return sharp(buffer).toFormat(format).toBuffer();
}

export function generateImageUrl(path: string, width: number, height: number): string {
  return `${process.env.CDN_URL}/${path}?w=${width}&h=${height}`;
}
