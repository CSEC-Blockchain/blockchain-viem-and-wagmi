# Task 05 — Disconnect Feedback Banner

**Level:** Level 1 · Beginner  
**Goal:** Show a brief, friendly confirmation banner or message when the user clicks **Disconnect**.

## Files to Inspect & Edit

- `src/components/ConnectWallet.tsx`

## Hints

- `useDisconnect()` returns a TanStack Query mutation (`disconnectMutation`), which supports `disconnectMutation.isSuccess` or callbacks like `disconnectMutation.mutate(undefined, { onSuccess: () => ... })`.
- Add a small state flag (and optional `setTimeout` cleanup) to show `"Wallet disconnected"` for a few seconds, or hide it automatically once `isConnected` becomes `true` again.

## Acceptance Criteria

- [ ] Clicking **Disconnect** displays a visible confirmation message.
- [ ] Reconnecting the wallet clears the message cleanly.
- [ ] `npm run typecheck` passes with zero errors.
