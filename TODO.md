# TODO - Architecture refactor (theme modularization)

## Step 1: Create modular structure
- [x] Split `lib/generateCard.ts` into orchestrator + per-theme renderers.
- [x] Create `lib/themes/{anime,cyber,neon,kawaii}.ts`.


## Step 2: Extract shared utilities
- [ ] Move shared helpers (esc, trunc, toInitials, seeded generators, scanlines/grid/hearts/stars, icon SVG constants, etc.) into `lib/svg/*`.

## Step 3: Update exports & imports
- [ ] Keep `generateCard(params)` public API stable.
- [ ] Ensure `Theme` and `CardParams` types remain available from `lib/generateCard.ts`.

## Step 4: Refactor theme dispatcher
- [ ] Update `generateCard.ts` to dispatch to theme modules.

## Step 5: Validate
- [ ] Run `npm run lint`.
- [ ] Run `npm run build`.
- [ ] Quick manual smoke: `/api/card?theme=anime&name=Hala&role=Frontend%20Developer&tags=React,TypeScript,Next.js` (and other themes). 

