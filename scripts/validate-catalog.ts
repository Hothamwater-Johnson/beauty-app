import { readFile } from 'node:fs/promises';
import { catalogSchema } from '../src/domain/catalog-schema.ts';

const catalogUrl = new URL('../catalog/catalog.json', import.meta.url);
const contents: unknown = JSON.parse(await readFile(catalogUrl, 'utf8'));
const result = catalogSchema.safeParse(contents);

if (!result.success) {
  console.error(result.error.issues);
  process.exitCode = 1;
} else {
  console.log(
    `Catalog ${result.data.catalogVersion} is valid (${result.data.products.length} fixture product).`,
  );
}
