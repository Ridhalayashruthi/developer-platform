import ConversionToolPage, { conversionMetadata } from '@/components/tools/ConversionToolPage';
import JsonCsvConverter from '@/features/tools/data-conversion/JsonCsvConverter';

const href = '/tools/json-to-csv';
const title = 'JSON to CSV Converter';
const description = 'Turn a JSON object or array into spreadsheet-ready CSV. Preview, copy, or download the output directly in your browser.';

export const metadata = conversionMetadata(title, description, href);

export default function JsonToCsvPage() {
  return (
    <ConversionToolPage href={href} title={title} description={description} guide={
      <>
        <h2 id="conversion-guide" className="text-xl font-semibold">Turn an API response into a spreadsheet</h2>
        <p className="mt-3 text-sm leading-6 text-subtle">
          Paste the array of records from an API response, convert it, and download the CSV. Each record becomes one row.
          Fields found in any row become columns; missing values are blank. Nested objects and arrays stay as JSON inside a cell.
        </p>
        <p className="mt-3 text-sm leading-6 text-subtle">Formula-like text is prefixed with an apostrophe before export to reduce the risk of spreadsheet apps interpreting it as a formula. Keep long identifiers in quotes in your JSON and import their columns as text in your spreadsheet to preserve every digit.</p>
      </>
    }>
      <JsonCsvConverter />
    </ConversionToolPage>
  );
}
