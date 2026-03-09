import * as fs from 'fs';
import * as path from 'path';
import { Batch } from './batch';

const STORAGE_FILE = path.join(process.cwd(), 'batches.json');

export function loadBatches(): Batch[] {
  try {
    const data = fs.readFileSync(STORAGE_FILE, 'utf-8');
    return JSON.parse(data);
  } catch (err) {
    return [];
  }
}

export function saveBatches(batches: Batch[]): void {
  const data = JSON.stringify(batches, null, 2);
  fs.writeFileSync(STORAGE_FILE, data);
}
