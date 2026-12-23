#### DevWorkKit (formerly DevToolkit Hub)

**100% Client-Side Developer Utilities, DevDocuSign PDF Signer, Salary & Freelance Calculators, and Engineering Career Prep.** 

🔗 **Live App:** [https://devworkkit.vercel.app/](https://devworkkit.vercel.app/) 

Existing DevToolkit Hub links continue to work. Roadmap progress is browser-domain-specific; export your old progress before importing it at the new address.

#### ✨ Why DevWorkKit?

Developers often need to decode JWTs, format JSON payloads, generate UUIDs, or sign confidential PDF contracts—without pasting sensitive data into third-party servers. 

**DevWorkKit** processes the browser utilities locally. Interview search uses the server; page analytics may record visits: 

* **Local browser utilities:** Files, tokens, and tool inputs are processed on your device. Interview search may send your query to the site.
* **No Signups or Paywalls:** Instant access to every utility and calculator.
* **Fast & Privacy-First:** Built with Web Crypto APIs, pdf-lib, and PDF.js.

#### 🛠️ What's Inside (17 Live Tools + Career Hub)

#### ✍️ Flagship PDF Tool

* **[DevDocuSign (PDF Signer)](https://devworkkit.vercel.app/tools/pdf-signer):** Draw, type, or upload signatures, position and resize across multi-page PDFs, add date stamps, and export flattened PDFs locally.

#### ⚡ Developer Utilities

* **[Bug Report Studio](https://devworkkit.vercel.app/tools/bug-report-studio):** Build a reviewable Markdown issue report with reproduction steps and optional local JSON redaction.
* **[JSON Payload Redactor](https://devworkkit.vercel.app/tools/payload-redactor):** Mask values under selected field names in nested JSON. Review the output before sharing; it does not detect every secret.
* **[JSON Formatter & Validator](https://devworkkit.vercel.app/tools/json-formatter):** Beautify, minify, and validate JSON payloads with real-time syntax error detection.
* **[JWT Decoder](https://devworkkit.vercel.app/tools/jwt-decoder):** Inspect JWT headers, payload claims, and expiration timestamps locally.
* **[UUID Generator](https://devworkkit.vercel.app/tools/uuid-generator):** Generate cryptographically secure v4 UUIDs in single or bulk batches.
* **[Base64 Encoder / Decoder](https://devworkkit.vercel.app/tools/base64-encoder):** Convert UTF-8 text and Base64 strings instantaneously.
* **[Color Picker](https://devworkkit.vercel.app/tools/color-picker):** Convert visually between HEX, RGB, HSL, and CSS variables.
* **[Regex Tester](https://devworkkit.vercel.app/tools/regex-tester):** Test JavaScript regular expressions with flags and live match highlighting.
* **[Password Generator](https://devworkkit.vercel.app/tools/password-generator):** Generate high-entropy passwords via Web Crypto CSPRNG (crypto.getRandomValues).
* **[Unix Timestamp Converter](https://devworkkit.vercel.app/tools/timestamp-converter):** Convert epoch timestamps (seconds/milliseconds) to UTC, ISO-8601, and local time.

* **[IPv4 Subnet Calculator](https://devworkkit.vercel.app/tools/subnet-calculator):** Calculate CIDR blocks, host ranges and subnet masks.
* **[URL Encoder & Decoder](https://devworkkit.vercel.app/tools/url-encoder-decoder):** Encode and decode URL parameters.
* **[JSON to CSV Converter](https://devworkkit.vercel.app/tools/json-to-csv):** Convert JSON records into CSV locally.

#### 💰 Salary & Freelance Calculators

* **[CTC to In-Hand Calculator](https://devworkkit.vercel.app/tools/ctc-calculator):** Estimate monthly take-home salary under India's New Tax Regime with EPF and professional tax breakdowns.
* **[Freelance Rate Calculator](https://devworkkit.vercel.app/tools/freelance-rate-calculator):** Calculate minimum sustainable hourly, daily, and monthly retainer rates across USD, EUR, and INR.
* **[Salary Hike Calculator](https://devworkkit.vercel.app/tools/salary-hike-calculator):** Compare competing job offers, percentage increments, and monthly take-home jumps.

#### 🎯 Career & Learning Hub

* **[Interview Sprint](https://devworkkit.vercel.app/interview/sprint):** Practice up to five curated questions, self-rate after reviewing worked answers, and copy a personal review plan.
* **[Interview Q&A Bank](https://devworkkit.vercel.app/interview):** Senior-level technical interview questions, architecture trade-offs, and explanations.
* **[Developer Roadmaps](https://devworkkit.vercel.app/roadmaps):** Interactive learning paths for Frontend, Backend, Full-Stack, and AI Engineering.
* **[AI Prompt & Token Estimator](https://devworkkit.vercel.app/ai):** Estimate prompt token usage and LLM API costs locally.

#### 🧱 Tech Stack

* **Framework:** Next.js 16 (App Router)
* **UI & Language:** React 19, TypeScript 5
* **Styling:** Tailwind CSS v4, shadcn/ui (@base-ui/react), Lucide React
* **Client-Side PDF & Crypto:** pdf-lib, pdfjs-dist (PDF.js), Web Crypto API
* **Deployment & SEO:** Vercel, Dynamic sitemap.ts & robots.ts, Google Analytics 4

#### 🚀 Getting Started Locally

bash

# 1. Clone the repository
git clone https://github.com/Ridhalayashruthi/developer-platform.git
cd developer-platform

# 2. Install dependencies
npm install

# 3. Run the development server
npm run dev

Use code with caution.

Copy code text to clipboard.

Open [http://localhost:3000](http://localhost:3000) in your browser to explore the workspace. 

#### Useful Scripts

bash

npm run check   # Run TypeScript typecheck + ESLint on src/
npm run build   # Build production bundle

Use code with caution.

Copy code text to clipboard.

#### Interview question search

Search matches the built-in bank and can find answered threads through the public Stack Exchange API. Only selected technical keywords are sent to the API. Answers are read on the original sites. Interview search does not use generative AI or require a Gemini key.

#### 📄 License

This project is open source and available under the [MIT License](LICENSE).

### Shared light and dark themes

Light mode is the default. The theme switch saves a visitor’s choice on their browser.

Edit the color values in [`src/app/theme.css`](src/app/theme.css) to update the site palette. Components use semantic Tailwind utilities such as `bg-card`, `text-foreground`, and `bg-primary`, instead of individual hex colors or palette shades. Add new color roles here rather than defining one-off page colors. PDF paper and ink, the sample color in the color picker, and the favicon are independent of the interface palette.
