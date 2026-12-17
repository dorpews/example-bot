import { dirname, join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

// O @ezzi/base não expõe o EzziApp nem um método público de reload.
// Resolvemos o arquivo interno do pacote para acessar o singleton usado pelo bootstrap.
const entry = fileURLToPath(import.meta.resolve('@ezzi/base'));
const { EzziApp } = await import(pathToFileURL(join(dirname(entry), 'app.js')).href);

export const app = EzziApp.getInstance();
