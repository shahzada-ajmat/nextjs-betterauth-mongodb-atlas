# Billin.in - Next.js Better-Auth & MongoDB Atlas Engine

A high-performance identity infrastructure and dashboard control panel built using the Next.js App Router framework. This repository showcases a secure integration of **Better-Auth** paired with **Google OAuth 2.0 Social Sign-In**, utilizing a cloud-hosted **MongoDB Atlas** document cluster for dynamic user profiling and session lifecycle token validation.

---

## 🔐 Identity & Document Tier Architecture

This variation was developed to refine, test, and anchor non-relational identity access workflows:
* **Better-Auth NoSQL Adapters:** Handles incoming user payloads and automatically manages session lifecycle records natively as JSON documents.
* **Google OAuth Identity Engine:** Streamlines single sign-on (SSO) scopes from the Google Developer Console, converting trusted profile keys into active cookies.
* **Dynamic Persistence:** Authenticated accounts are mapped instantly to clusters within your Atlas database, saving real-time account data inside dedicated collections.

---

## ⚡ Key Engineering Features

* **Multi-Channel Registration:** Supports traditional forms (Full Name, Email validation parameters, cryptographically Hashed Passwords) alongside the native Google authentication layer.
* **Responsive Visual Command UI:** Greets validated user states with a pristine administrative layout tracking system metrics, custom profile metadata cards, and network status details.
* **Isolated Server Control Operations:** Leverages decoupled client initializers (`auth-client.ts`) and backend handler engines (`auth.ts`) to avoid leaking client-side access keys.
* **Polished Dashboard Display:** Built using Tailwind CSS utility matrices featuring crisp typography layouts, unified navigation headers, and responsive forms.

---

## 🛠️ Local Environment Secrets (`.env`)

To configure your local environment or reconnect your Google API developer tokens, initialize a `.env` file in your project root using this structured template:

```env
PORT=3000

# 1. MONGODB ATLAS CLUSTER LINK
MONGODB_URI=mongodb+srv://<USER>:<ENCODED_PASSWORD>@cluster0.mongodb.net/myDBOnline?retryWrites=true&w=majority

# 2. BETTER-AUTH SPECIFIC VARIABLES
BETTER_AUTH_SECRET=your_generated_secure_jwt_secret_token_phrase
BETTER_AUTH_URL=http://localhost:3000

# 3. GOOGLE CLOUD APP INSTANCE CREDS
GOOGLE_CLIENT_ID=your_apps_unique_google_client_id.apps.googleusercontent.com
GOOGLE_CLIENT_SECRET=GOCSPX-your_apps_private_google_developer_secret_hash


├── src/
│   ├── app/                 # Next.js App Router Framework
│   │   ├── api/             # Dynamic route handlers processing Better-Auth callbacks
│   │   ├── auth/            # Interface layout modules
│   │   │   ├── signin/      # Social authorization capture view (Google OAuth)
│   │   │   └── signup/      # Standard platform identity fields setup
│   │   ├── dashboard/       # Protected application user panel views
│   │   ├── globals.css      # Core Tailwind CSS asset injection utilities
│   │   ├── layout.tsx       # Root document structure layout baseline
│   │   └── page.tsx         # Billin.in marketing landing page viewport template
│   ├── components/          # Sharable UI interface fragments
│   │   └── logout.tsx       # State-aware session destructor action buttons
│   └── lib/                 # Backend management cores
│       ├── auth-client.ts   # Better-Auth operational frontend client map
│       └── auth.ts          # Core authentication providers configuration (Atlas link)
├── .env                     # Private localized parameters, cluster URIs, and credentials (ignored)
├── .gitignore               # Structural version exclusion configurations
├── next.config.mjs          # Next.js server runtime adjustments configuration
├── package.json             # Root workspace dependency tree catalogs
└── tsconfig.json            # Strict Type system verification boundaries