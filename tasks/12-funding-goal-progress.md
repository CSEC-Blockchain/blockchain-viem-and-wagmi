# Task 12 — Campaign Funding Goal & Progress Bar

**Level:** Level 3 · Advanced  
**Goal:** Add a configurable campaign target (for example `0.5 ETH`) to `DonationStats.tsx` and render a progress bar using `BigInt`-safe math.

## Files to Inspect & Edit

- `src/components/DonationStats.tsx`
- `src/contracts/contractConfig.ts` *(optional constant for goal)*

## Hints

- Define `const CAMPAIGN_GOAL_WEI = parseEther('0.5')`.
- Calculate integer percentage safely with `BigInt` before converting to a bounded `0..100` number for CSS width:
  ```ts
  const rawPercent =
    totalDonationsWei !== undefined && CAMPAIGN_GOAL_WEI > 0n
      ? Number((totalDonationsWei * 100n) / CAMPAIGN_GOAL_WEI)
      : 0;
  const clampedPercent = Math.min(100, Math.max(0, rawPercent));
  ```
- Show `"Goal Reached!"` badge when `totalDonationsWei >= CAMPAIGN_GOAL_WEI`.

## Acceptance Criteria

- [ ] Progress bar reflects live `totalDonationsWei` against the target goal.
- [ ] Updates automatically when a new donation confirms.
- [ ] Caps bar width at `100%` even if donations exceed the goal.
- [ ] `npm run typecheck` passes with zero errors.
