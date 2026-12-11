import ConversionToolPage, { conversionMetadata } from '@/components/tools/ConversionToolPage';
import UrlConverter from '@/features/tools/data-conversion/UrlConverter';

const href = '/tools/url-encoder-decoder';
const title = 'URL Encoder & Decoder';
const description = 'Percent-encode a URL parameter or decode %20, %26, and other escaped characters. Supports Unicode and optional form-style spaces.';

export const metadata = conversionMetadata(title, description, href);

export default function UrlEncoderDecoderPage() {
  return (
    <ConversionToolPage href={href} title={title} description={description} guide={
      <>
        <h2 id="conversion-guide" className="text-xl font-semibold">When should you encode a URL value?</h2>
        <p className="mt-3 text-sm leading-6 text-subtle">
          Encode a single parameter value such as <code className="font-mono text-foreground">coffee &amp; tea</code> before adding it to a URL.
          The result is <code className="font-mono text-foreground">coffee%20%26%20tea</code>. The ampersand stays part of the search text instead of starting a new parameter.
        </p>
        <p className="mt-3 text-sm leading-6 text-subtle">Don&apos;t encode a whole URL if its slashes, question mark, and separators should still work. For form-style values, turn on the option to use + for spaces; literal plus signs still encode as %2B.</p>
      </>
    }>
      <UrlConverter />
    </ConversionToolPage>
  );
}
