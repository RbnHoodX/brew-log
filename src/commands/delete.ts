import { loadBatches, saveBatches } from '../store';

export function deleteBatch(id: number): void {
  const batches = loadBatches();
  const index = batches.findIndex(b => b.id === id);

  if (index === -1) {
    console.log('Batch not found');
    return;
  }

  batches.splice(index, 1);
  saveBatches(batches);
  console.log('Batch deleted');
}
