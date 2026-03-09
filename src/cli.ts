import { Command } from 'commander';
import { addBatch } from './commands/add';
import { listBatches } from './commands/list';
import { deleteBatch } from './commands/delete';

const program = new Command();

program
  .name('brew-log')
  .description('A CLI homebrew fermentation tracker')
  .version('1.0.0');

program
  .command('add <name>')
  .description('Add a new batch')
  .option('-s, --style <style>', 'Beer style')
  .action((name: string, options: { style?: string }) => {
    const style = options.style || 'Ale';
    addBatch(name, style);
  });

program
  .command('list')
  .description('List all batches')
  .action(() => {
    listBatches();
  });

program
  .command('delete <id>')
  .description('Delete a batch by ID')
  .action((id: string) => {
    const batchId = parseInt(id);
    deleteBatch(batchId);
  });

export { program };
