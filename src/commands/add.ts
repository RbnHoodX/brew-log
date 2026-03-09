import { loadBatches, saveBatches } from '../store';
import { createBatch } from '../batch';

export function addBatch(name: string, style: string): void {
  const batches = loadBatches();
  let nextId = 1;
  if (batches.length > 0) {
    nextId = batches[batches.length - 1].id + 1;
  }
  const newBatch = createBatch(nextId, name, style);
  batches.push(newBatch);
  saveBatches(batches);
  console.log('Added batch ' + nextId);
}
