import { readFile } from 'node:fs/promises';
import { catalogSchema } from '../src/domain/catalog-schema.ts';
import { analyzeCatalogCoverage } from '../src/domain/catalog-coverage.ts';

const catalogUrl = new URL('../catalog/catalog.json', import.meta.url);
const contents: unknown = JSON.parse(await readFile(catalogUrl, 'utf8'));
const result = catalogSchema.safeParse(contents);

if (!result.success) {
  for (const issue of result.error.issues)
    console.error(
      `${issue.path.length ? issue.path.join('.') : '<catalog>'}: ${issue.message}`,
    );
  process.exitCode = 1;
} else {
  const report = analyzeCatalogCoverage(result.data);
  console.log(
    `Catalog ${result.data.catalogVersion}: ${result.data.products.length} valid products`,
  );
  console.table(report.categoryCounts);
  console.log('Known claims:', report.knownClaimCounts);
  console.log('Price tiers:', report.priceTierCounts);
  if (report.errors.length) {
    for (const error of report.errors) console.error(`Coverage: ${error}`);
    process.exitCode = 1;
  } else
    console.log('Coverage gate passed for all 28 undertone/depth profiles.');
}
