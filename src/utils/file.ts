import fs from 'fs';
import path from 'path';

export function saveFile(filePath: string, data: Buffer) {
  fs.writeFileSync(path.resolve(__dirname, filePath), data);
}

export function readFile(filePath: string): Buffer {
  return fs.readFileSync(path.resolve(__dirname, filePath));
}

export function deleteFile(filePath: string) {
  fs.unlinkSync(path.resolve(__dirname, filePath));
}