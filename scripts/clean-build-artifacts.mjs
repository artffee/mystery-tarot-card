// Build-only cleanup of abandoned transfer fragments. Complete books, PDFs,
// card images and encrypted editions keep their existing names and bytes.
import {readdir,stat,rm} from 'node:fs/promises';
import path from 'node:path';
const root='dist/client';let removed=0,bytes=0;
async function walk(dir){for(const entry of await readdir(dir,{withFileTypes:true})){const file=path.join(dir,entry.name);if(entry.isDirectory())await walk(file);else if(/^\..+\.(?:pdf|epub|bin)\.[A-Za-z0-9]{6}(?:\.[A-Za-z0-9]{6})?$/.test(entry.name)){bytes+=(await stat(file)).size;await rm(file);removed++;}}}
await walk(root);console.log(`Excluded ${removed} incomplete transfer fragments (${bytes} bytes) from build output.`);
