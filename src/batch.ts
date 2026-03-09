export interface Batch {
  id: number;
  name: string;
  style: string;
  createdAt: string;
}

export function createBatch(id: number, name: string, style: string): Batch {
  const batch: Batch = {
    id: id,
    name: name,
    style: style,
    createdAt: new Date().toISOString()
  };
  return batch;
}
