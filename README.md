# InsureFlow Prototype — Deploy to Vercel

## Fastest path (Vercel CLI)
1. Install deps:      npm install
2. Login + deploy:    npx vercel
   - Follow the prompts (link/create project, accept defaults)
   - It will print a live URL like https://insureflow-prototype-xxxx.vercel.app
3. For production URL: npx vercel --prod

## Alternative: GitHub + Vercel dashboard
1. Push this folder to a new GitHub repo
2. Go to vercel.com -> New Project -> Import the repo
3. Framework preset: Vite (auto-detected) -> Deploy

## Local preview before deploying
npm install
npm run dev
