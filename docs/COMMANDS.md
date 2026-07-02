# Commandes recommandees

## Creer le projet Next

```bash
npx create-next-app@latest mon-petit-gp --typescript --eslint --app --src-dir --import-alias "@/*"
cd mon-petit-gp
```

## Copier ce pack dans le repo

```bash
cp -R ../mon-petit-gp-vscode-pack/. .
cp docs/ENV_EXAMPLE.env .env.example
```

## Installer Supabase

```bash
npm install @supabase/supabase-js @supabase/ssr
```

## Plus tard, pour Stripe

```bash
npm install stripe
```

## Checks apres chaque gros jet

```bash
npm run lint
npm run build
```

## Commit cadence

```bash
git add .
git commit -m "chore: add migration scaffold"
```

Puis un commit par jet :

```bash
git commit -m "feat: extract domain model"
git commit -m "feat: migrate prediction screen"
git commit -m "feat: add supabase auth and leagues"
```
