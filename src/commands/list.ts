import { loadBatches } from '../store';

export function listBatches(): void {
  const batches = loadBatches();

  if (batches.length === 0) {
    console.log('No batches found');
    return;
  }

  console.log('Batches:');
  for (let i = 0; i < batches.length; i++) {
    const b = batches[i];
    console.log(b.id + ': ' + b.name + ' (' + b.style + ')');
  }
}
