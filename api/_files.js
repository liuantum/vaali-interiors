// The folder for uploaded photos. Hostinger replaces the app's own folder on every deploy, so on Hostinger the
// photos go next to it: /home/<user>/domains/<domain>/uploads. UPLOAD_DIR chooses another folder.
import fs from 'node:fs/promises';
import path from 'node:path';
import {fileURLToPath} from 'node:url';

const app = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
function folder() {
  if (process.env.UPLOAD_DIR) return path.resolve(process.env.UPLOAD_DIR);
  const parts = app.split(path.sep), i = parts.indexOf('hbuilds');
  if (i > 0) return path.join(parts.slice(0, i).join(path.sep), 'uploads');
  return path.join(app, path.basename(app) === 'nodejs' ? '../uploads' : 'uploads');
}
export const uploadDir = folder();
export const uploadsWork = () => fs.mkdir(uploadDir, {recursive: true}).then(() => fs.access(uploadDir, fs.constants.W_OK)).then(() => true, e => { console.error('Uploads folder:', e.message); return false; });
export async function saveUpload(name, data) {
  await fs.mkdir(uploadDir, {recursive: true});
  await fs.writeFile(path.join(uploadDir, name), data, {flag: 'wx'});
}
