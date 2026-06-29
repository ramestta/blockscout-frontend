# Ramestta Blockscout Frontend — Customizations

UI patches applied on top of `blockscout/frontend` for the Ramestta block explorer.

## What this repo contains

This is **patches only** — NOT a full fork. It holds the files modified or
added on top of upstream `blockscout/frontend` to customize the UI for the
Ramestta network (RamaScan).

The full upstream codebase lives at https://github.com/blockscout/frontend
(not duplicated here to keep the repo small + traceable).

## Files in this repo

### Modified upstream files
- `next.config.js` — Ramestta build flags
- `pages/_app.tsx` — global app shell tweaks
- `tools/scripts/dev.sh` — local dev script

### Modified UI components
- `ui/home/HeroBanner.tsx` — Ramestta-branded hero
- `ui/home/LatestBlocks.tsx`, `LatestBlocksItem.tsx` — block list styling
- `ui/home/LatestTxsItem.tsx`, `LatestTxsItemMobile.tsx` — tx list styling
- `ui/home/Stats.tsx`, `Transactions.tsx` — homepage sections
- `ui/snippets/header/Burger.tsx`, `HeaderMobile.tsx` — header layout
- `ui/snippets/user/wallet/UserWalletMobile.tsx` — wallet UI
- `ui/home/indicators/ChainIndicatorsContainer.tsx`
- `ui/shared/stats/StatsWidget.tsx`
- `ui/shared/layout/components/Container.tsx`, `LayoutHome.tsx`
- `ui/pages/Home.tsx`

### Assets
- `public/icons/ramascan.svg` — Ramestta logo / favicon

## How to apply

```bash
# 1. Clone upstream
git clone https://github.com/blockscout/frontend.git
cd frontend

# 2. Clone this repo as a separate worktree
git clone https://github.com/ramestta/blockscout-frontend.git ../ramestta-patches

# 3. Copy patches over (overwrites upstream files)
rsync -av ../ramestta-patches/ --exclude=.git --exclude=README.md --exclude=.gitignore ./

# 4. Build
npm install
npm run build
```

## Deployment

Production: https://ramascan.com (mainnet) / https://pingaksha.ramascan.com (Pingaksha testnet)

Backend API: https://latest-backendapi.ramascan.com / https://testbackendapi.ramascan.com

## License

GPL-3.0 (same as upstream blockscout/frontend)
