import fs from 'fs';
import path from 'path';

export const saveFile = (filePath, data) => {
  fs.writeFileSync(path.resolve(__dirname, filePath), data);
};

export const readFile = (filePath) => {
  return fs.readFileSync(path.resolve(__dirname, filePath), 'utf8');
};

export const deleteFile = (filePath) => {
  fs.unlinkSync(path.resolve(__dirname, filePath));
};
