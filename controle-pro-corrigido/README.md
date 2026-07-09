# 🎯 Controle PRO

Premium sports betting bankroll management application built with Next.js, React, and TailwindCSS.

## Features

✅ **Conciliação de Saldo** — Manage all betting houses, add new ones, edit balances  
✅ **CRUD completo** — Add, edit, adjust, and delete houses seamlessly  
✅ **localStorage persistence** — Your data stays safe locally  
✅ **Premium UI** — Glassmorphism, gradients, smooth animations  
✅ **Responsive design** — Works on desktop, tablet, and mobile  

## Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: TailwindCSS + CSS animations
- **UI Components**: lucide-react, Recharts (for future charts)
- **Storage**: localStorage (ready for Supabase)

## Quick Start

### 1. Clone & Install

```bash
git clone https://github.com/seu-usuario/controle-pro.git
cd controle-pro
npm install
```

### 2. Run Locally

```bash
npm run dev
# Open http://localhost:3000
```

### 3. Build for Production

```bash
npm run build
npm start
```

## Deploy on Vercel

### Option A: Automatic (Recommended)

1. Push your code to GitHub
2. Go to [vercel.com/new](https://vercel.com/new)
3. Connect your GitHub account
4. Select the `controle-pro` repo
5. Click **Deploy** — done! 🚀

### Option B: Manual CLI

```bash
npm install -g vercel
vercel
# Follow the prompts
```

## Project Structure

```
controle-pro/
├── src/
│   ├── app/
│   │   ├── page.tsx              # Home page
│   │   ├── layout.tsx            # Root layout + navigation
│   │   ├── globals.css           # Global styles
│   │   ├── dashboard/
│   │   │   └── page.tsx          # Dashboard (WIP)
│   │   └── conciliacao/
│   │       └── page.tsx          # Conciliação com CRUD ✅
│   └── components/
│       └── Navigation.tsx         # Top navigation bar
├── package.json
├── tsconfig.json
├── tailwind.config.ts
├── postcss.config.js
├── next.config.js
└── README.md
```

## Features Roadmap

- [ ] Dashboard com KPIs
- [ ] Calculadora de operações (duplo green, freebet, super odds, bingo)
- [ ] Gráficos de evolução de banca
- [ ] Ranking de performance
- [ ] Calendário de operações
- [ ] Supabase integration para persistência em BD
- [ ] BankAI assistant (Claude API)

## Storage & Data

Currently uses **localStorage** for client-side persistence. When ready to use a real database:

1. Set up [Supabase](https://supabase.com)
2. Add `DATABASE_URL` to Vercel environment variables
3. Implement server-side sync

## Troubleshooting

### Build fails locally
```bash
rm -rf .next node_modules
npm install
npm run build
```

### Port 3000 already in use
```bash
npm run dev -- -p 3001
```

### localStorage not working
This is normal in preview/staging — use production domain.

## License

MIT

## Support

Questions? Create an issue on GitHub or reach out directly.

---

**Made with ❤️ for sports bettors**
