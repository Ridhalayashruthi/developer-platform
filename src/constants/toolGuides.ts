import type { FaqItem } from "@/components/tools/ToolGuide";

export interface ToolGuideContent {
  title: string;
  overview: string;
  steps: string[];
  useCases: string[];
  faqs: FaqItem[];
}

export const TOOL_GUIDES: Record<string, ToolGuideContent> = {
  "json-formatter": {
    title: "About the Online JSON Formatter & Validator",
    overview:
      "JSON (JavaScript Object Notation) is the standard data-interchange format for modern REST APIs, webhooks, and configuration files. Minified single-line JSON payloads from network logs are nearly impossible to inspect manually. This browser-based JSON Formatter beautifies raw JSON with clean indentation, validates strict RFC 8259 syntax rules, and minifies payloads for production.",
    steps: [
      "Paste raw or minified JSON into the input editor.",
      "Choose 2 or 4 spaces, then Format JSON; use Minify JSON to strip whitespace.",
      "Review any highlighted syntax error messages (such as trailing commas or unquoted keys).",
      "Copy the formatted output directly to your clipboard with one click.",
    ],
    useCases: [
      "Debugging nested REST API and GraphQL responses during frontend development.",
      "Validating webhook payloads and package.json or tsconfig.json configurations.",
      "Compressing large JSON fixtures before embedding them in environment variables.",
    ],
    faqs: [
      {
        question: "Is my JSON data sent to any server?",
        answer:
          "No. Parsing and formatting run locally. The formatter preserves numeric and string spellings rather than reserializing them as JavaScript values.",
      },
      {
        question: "Why does valid JavaScript object syntax fail JSON validation?",
        answer:
          "Strict JSON requires double quotes around all property keys and string values, forbids trailing commas after the last item, and does not allow comments or single-quoted strings.",
      },
    ],
  },
  "jwt-decoder": {
    title: "About the Client-Side JWT Decoder",
    overview:
      "JSON Web Tokens (JWT) are compact, URL-safe tokens used for stateless authentication in OAuth 2.0 and OpenID Connect workflows. Each token consists of three Base64URL-encoded segments separated by dots: Header, Payload, and Signature. This tool decodes your token's header and payload claims locally so you can inspect claimed roles, scopes, and expiration timestamps. Treat claims as untrusted until verified by your application.",
    steps: [
      "Paste your three-part JWT string (eyJ...) into the token input field.",
      "Inspect the decoded header to see the claimed algorithm (such as HS256 or RS256).",
      "Check the decoded Payload claims including sub, iat, and exp expiration timestamps.",
    ],
    useCases: [
      "Troubleshooting expired access tokens and 401 Unauthorized API errors.",
      "Inspecting example role and tenant claims in development or test tokens.",
      "Inspecting OAuth ID tokens during single-sign-on integration.",
    ],
    faqs: [
      {
        question: "Should I paste a production JWT?",
        answer:
          "Use a test or redacted token when practical. Decoding on this page runs locally, but a production bearer token is still a credential. Do not share it in screenshots, logs, or messages.",
      },
      {
        question: "Does decoding a JWT verify its cryptographic signature?",
        answer:
          "No. Anyone with a JWT can Base64URL-decode its header and payload. Cryptographic signature verification must always be performed on your backend server using your secret or public key.",
      },
    ],
  },
  "uuid-generator": {
    title: "About the Cryptographic UUID v4 Generator",
    overview:
      "Universally Unique Identifiers (UUIDs) are 128-bit labels used across distributed databases, microservices, and frontend state management to uniquely identify records without central coordination. Version 4 UUIDs generate 122 random bits using cryptographically secure randomness, making collisions practically impossible.",
    steps: [
      "Select how many UUIDs you need to generate in bulk.",
      "Toggle uppercase formatting or hyphen removal depending on your database schema.",
      "Click Generate UUIDs, then copy the batch as plain lines or a JSON array.",
    ],
    useCases: [
      "Seeding primary keys in PostgreSQL, MongoDB, and DynamoDB test datasets.",
      "Generating correlation IDs for distributed API request tracing.",
      "Creating unique client-side keys for optimistic UI updates.",
    ],
    faqs: [
      {
        question: "How are these UUIDs generated?",
        answer:
          "They are generated natively via the Web Crypto API (crypto.randomUUID()), which uses a cryptographically strong pseudo-random number generator (CSPRNG).",
      },
      {
        question: "What is the probability of a UUID v4 collision?",
        answer:
          "With 122 bits of entropy (5.3 x 10^36 possible values), you would need to generate over 2.7 quintillion UUIDs to have a 50% chance of a single duplicate.",
      },
    ],
  },
  "base64-encoder": {
    title: "About the UTF-8 Safe Base64 Encoder & Decoder",
    overview:
      "Base64 encoding converts binary or UTF-8 text data into an ASCII string format using 64 printable characters. It prevents data corruption when transmitting payloads across text-based protocols such as HTTP Basic Auth headers, JSON bodies, email attachments, and HTML data URIs.",
    steps: [
      "Switch between Encode and Decode mode.",
      "Type or paste your plain text or Base64 string into the editor.",
      "Copy the converted output immediately.",
    ],
    useCases: [
      "Formatting non-sensitive test data for text-only protocols.",
      "Decoding Base64 from an API fixture or configuration example.",
      "Embedding small SVG icons or metadata strings inside CSS and HTML data URLs.",
    ],
    faqs: [
      {
        question: "Does this tool support emojis and non-ASCII Unicode characters?",
        answer:
          "Yes. Unlike standard browser btoa() which throws errors on multi-byte characters, this encoder converts strings via UTF-8 byte arrays first.",
      },
      {
        question: "Is Base64 a form of encryption?",
        answer:
          "No. Base64 is a reversible encoding scheme, not encryption—never use it alone to protect confidential passwords without proper encryption.",
      },
    ],
  },
  "color-picker": {
    title: "About the HEX, RGB & HSL Color Picker",
    overview:
      "Modern CSS workflows require converting brand colors seamlessly between hexadecimal codes, RGB channels, and HSL (Hue, Saturation, Lightness) values. HSL is especially useful in Tailwind CSS and design systems because adjusting lightness creates consistent hover and border shades.",
    steps: [
      "Choose text and background colors with the swatches or paste a 3- or 6-digit HEX code.",
      "Read the contrast ratio and check the example text on the chosen background.",
      "Copy the exact CSS color string you need for your stylesheet.",
    ],
    useCases: [
      "Building accessible light and dark mode palettes for Tailwind CSS and CSS variables.",
      "Converting design tokens from Figma specs into CSS rgba() or hsl() declarations.",
      "Checking visual contrast and brightness variations for UI buttons.",
    ],
    faqs: [
      {
        question: "When should I use HSL instead of HEX in CSS?",
        answer:
          "HSL makes it intuitive to create lighter or darker hover states by keeping Hue and Saturation fixed while adjusting only the Lightness percentage.",
      },
    ],
  },
  "regex-tester": {
    title: "About the Live JavaScript Regex Tester",
    overview:
      "Regular Expressions (RegEx) let developers validate user input, extract structured tokens from logs, and perform complex string replacements. Testing patterns against real sample text before shipping prevents subtle edge-case bugs and catastrophic backtracking.",
    steps: [
      "Enter your regular expression pattern (without surrounding slashes) and toggle flags like g, i, or m.",
      "Paste multi-line sample text into the test string box.",
      "Review match offsets and capture groups, or copy the match list.",
    ],
    useCases: [
      "Validating email formats, semantic version numbers, and URL slugs.",
      "Extracting IP addresses, timestamps, or error codes from server logs.",
      "Writing search-and-replace patterns for code refactoring.",
    ],
    faqs: [
      {
        question: "Which regex engine does this tester use?",
        answer:
          "It uses your browser’s JavaScript RegExp engine. Different runtimes may support different flags, and this tool stops tests that exceed its time or result limit.",
      },
    ],
  },
  "password-generator": {
    title: "About the Cryptographic Password Generator",
    overview:
      "Weak or reused passwords remain the primary cause of credential-stuffing breaches. Strong passwords combine high character length (16+ characters) with unpredictable randomness across uppercase letters, lowercase letters, digits, and special symbols.",
    steps: [
      "Enter a length from 8 to 128. Prefer a longer password when the site accepts it.",
      "Select the character sets required by your target service.",
      "Click Generate password. Copy it to your password manager without revealing it on screen.",
    ],
    useCases: [
      "Creating unique passwords for accounts and services that accept password-based sign-in.",
      "Generating unique credentials for developer cloud accounts and staging environments.",
    ],
    faqs: [
      {
        question: "Why is crypto.getRandomValues() better than Math.random()?",
        answer:
          "Math.random() is predictable and not designed for security, whereas crypto.getRandomValues() pulls entropy directly from your operating system's cryptographic random source.",
      },
    ],
  },
};