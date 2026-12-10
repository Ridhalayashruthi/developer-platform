import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Privacy Policy',
  description: 'How DevToolkit Hub handles browser tool inputs, interview practice requests, and site analytics.',
};

const linkClass = 'text-violet-300 underline underline-offset-4 hover:text-violet-200';

export default function PrivacyPolicyPage() {
  return (
    <article className="mx-auto max-w-3xl space-y-8 px-5 py-12 sm:py-16">
      <header className="space-y-3 border-b border-slate-800 pb-6">
        <h1 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">Privacy Policy</h1>
        <p className="text-sm text-slate-400">DevToolkit Hub · Updated December 10, 2026</p>
        <p className="leading-relaxed text-slate-300">
          Most tools run in your browser. Interview search, AI practice, and site analytics work differently.
          Here is what each feature sends and why.
        </p>
      </header>

      <section className="space-y-2">
        <h2 className="text-xl font-semibold text-white">Browser tools and saved progress</h2>
        <p className="leading-relaxed text-slate-300">
          The PDF Signer, JSON Formatter, JWT Decoder and similar browser utilities process
          their tool inputs on your device. Those inputs are not sent to DevToolkit Hub for
          processing. Interview progress you mark in the question bank is saved in browser
          storage on this device; clearing that storage removes the saved progress.
        </p>
      </section>

      <section className="space-y-2">
        <h2 className="text-xl font-semibold text-white">Interview search</h2>
        <p className="leading-relaxed text-slate-300">
          Search submits your query and selected difficulty to our server to match the question
          bank. To find related community threads, the server may send recognized technical
          keywords, such as React or useEffect, to the Stack Exchange API. It does not send
          your full prompt, selected difficulty, or browser identity to Stack Exchange.
        </p>
        <a className={linkClass} href="https://stackoverflow.com/legal/privacy-policy">Stack Overflow privacy policy</a>
      </section>

      <section className="space-y-2">
        <h2 className="text-xl font-semibold text-white">AI interview practice</h2>
        <p className="leading-relaxed text-slate-300">
          When you explicitly submit a request for personalized questions, DevToolkit Hub sends
          your prompt and selected difficulty to its server and, when AI generation is available,
          to Google Gemini to generate a response. Do not enter passwords, private code,
          confidential job documents or personal information. You can browse the curated
          question bank without submitting an AI prompt.
        </p>
        <a className={linkClass} href="https://ai.google.dev/gemini-api/terms">Google Gemini API terms and data-use information</a>
      </section>

      <section className="space-y-2">
        <h2 className="text-xl font-semibold text-white">Analytics and advertising</h2>
        <p className="leading-relaxed text-slate-300">
          The live site uses Google Analytics 4 to understand which pages people use and how
          they interact with the site. Google Analytics can use cookies and receive device,
          browser, and approximate location information. See{' '}
          <a className={linkClass} href="https://policies.google.com/technologies/partner-sites">how Google uses data from partner sites</a>.
          You can manage cookies in your browser and use{' '}
          <a className={linkClass} href="https://tools.google.com/dlpage/gaoptout">Google’s Analytics opt-out add-on</a>.
        </p>
        <p className="leading-relaxed text-slate-300">
          DevToolkit Hub does not currently serve AdSense ads. If advertising is enabled in
          the future, this policy will be updated to describe the advertising services and
          available choices.
        </p>
      </section>

      <section className="space-y-2">
        <h2 className="text-xl font-semibold text-white">Contact</h2>
        <p className="leading-relaxed text-slate-300">
          For privacy questions or requests, email{' '}
          <a className={linkClass} href="mailto:shruthilakshmanan21@gmail.com">shruthilakshmanan21@gmail.com</a>.
        </p>
      </section>
    </article>
  );
}
