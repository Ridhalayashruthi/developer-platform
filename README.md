#### DevToolkit Hub

**100% Client-Side Developer Utilities, DevDocuSign PDF Signer, Salary & Freelance Calculators, and Engineering Career Prep.** 

🔗 **Live App:** [https://devtoolkit-hub.vercel.app/](https://devtoolkit-hub.vercel.app/) 

#### ✨ Why DevToolkit Hub?

Developers often need to decode JWTs, format JSON payloads, generate UUIDs, or sign confidential PDF contracts—without pasting sensitive data into third-party servers. 

**DevToolkit Hub** executes all tool logic **100% locally in browser memory**: 

* **Zero Server Uploads:** Files, tokens, and inputs never leave your device.
* **No Signups or Paywalls:** Instant access to every utility and calculator.
* **Fast & Privacy-First:** Built with Web Crypto APIs, pdf-lib, and PDF.js.

#### 🛠️ What's Inside (12 Live Tools + Career Hub)

#### ✍️ Flagship PDF Tool

* **[DevDocuSign (PDF Signer)](https://devtoolkit-hub.vercel.app/tools/pdf-signer):** Draw, type, or upload signatures, position and resize across multi-page PDFs, add date stamps, and export flattened PDFs locally.

#### ⚡ Developer Utilities

* **[JSON Formatter & Validator](https://devtoolkit-hub.vercel.app/tools/json-formatter):** Beautify, minify, and validate JSON payloads with real-time syntax error detection.
* **[JWT Decoder](https://devtoolkit-hub.vercel.app/tools/jwt-decoder):** Inspect JWT headers, payload claims, and expiration timestamps locally.
* **[UUID Generator](https://devtoolkit-hub.vercel.app/tools/uuid-generator):** Generate cryptographically secure v4 UUIDs in single or bulk batches.
* **[Base64 Encoder / Decoder](https://devtoolkit-hub.vercel.app/tools/base64-encoder):** Convert UTF-8 text and Base64 strings instantaneously.
* **[Color Picker](https://devtoolkit-hub.vercel.app/tools/color-picker):** Convert visually between HEX, RGB, HSL, and CSS variables.
* **[Regex Tester](https://devtoolkit-hub.vercel.app/tools/regex-tester):** Test JavaScript regular expressions with flags and live match highlighting.
* **[Password Generator](https://devtoolkit-hub.vercel.app/tools/password-generator):** Generate high-entropy passwords via Web Crypto CSPRNG (crypto.getRandomValues).
* **[Unix Timestamp Converter](https://devtoolkit-hub.vercel.app/tools/timestamp-converter):** Convert epoch timestamps (seconds/milliseconds) to UTC, ISO-8601, and local time.

#### 💰 Salary & Freelance Calculators

* **[CTC to In-Hand Calculator](https://devtoolkit-hub.vercel.app/tools/ctc-calculator):** Estimate monthly take-home salary under India's New Tax Regime with EPF and professional tax breakdowns.
* **[Freelance Rate Calculator](https://devtoolkit-hub.vercel.app/tools/freelance-rate-calculator):** Calculate minimum sustainable hourly, daily, and monthly retainer rates across USD, EUR, and INR.
* **[Salary Hike Calculator](https://devtoolkit-hub.vercel.app/tools/salary-hike-calculator):** Compare competing job offers, percentage increments, and monthly take-home jumps.

#### 🎯 Career & Learning Hub

* **[Interview Q&A Bank](https://devtoolkit-hub.vercel.app/interview):** Senior-level technical interview questions, architecture trade-offs, and explanations.
* **[Developer Roadmaps](https://devtoolkit-hub.vercel.app/roadmaps):** Interactive learning paths for Frontend, Backend, Full-Stack, and AI Engineering.
* **[AI Prompt & Token Estimator](https://devtoolkit-hub.vercel.app/ai):** Estimate prompt token usage and LLM API costs locally.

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

#### Interview practice

The curated bank works without any API key. Custom practice only calls Gemini after the visitor explicitly submits an adult-confirmed request. Prompts are not embedded in share links or written to a cache by this endpoint.

- `GEMINI_API_KEY`: optional server-only credential. Without it, custom practice returns relevant matches from the bank.
- `GEMINI_MODEL`: optional provider model override. Default: `gemini-3.5-flash-lite`.
- `GEMINI_PAID_SERVICE`: leave unset unless the configured Google Cloud project has active billing. With Vercel country detection, requests from the EEA, Switzerland, and the UK fall back to the bank unless this is set to `true`.

The endpoint enforces a per-instance request budget. Set quotas in the provider project before opening AI generation to public traffic; instance limits are not a deployment-wide spending cap.

#### 📄 License

This project is open source and available under the [MIT License](LICENSE).