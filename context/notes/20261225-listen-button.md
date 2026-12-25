# Listen button on the Build Queue — 2026-12-25 — branch `feat/listen-button` (cut from main tip d757f00), PR to main (number in the PR), merged: no
## CURRENT
Brett (Dec 25): a button on any one queue item that reads just that item aloud, like the play button in Claude and Gemini, so he can sort and approve while driving; built so other pages can reuse it.
- `rc-listen.js`: shared player. The phone's own voice, no server, no cost, nothing leaves the phone. `RCListen.play({id,title,parts,actions,onNext,onLeave})`.
- `proposals.html`: Listen on every item and decision card. Player at the bottom: Approve, Snooze, Replay, Pause/Play, Next, speed. Approve and Snooze have an Undo. Merge and Yes/No need a second tap. Money or login decision cards are read but get no buttons.
- An item heard to the end and then left counts as "looked at" (existing `seen` field), so it is not read again as new.
- While the player is open the page never auto-reloads for an update.
Verified: `listen-button` 19 checks, full suite 701/701, real Chromium with a stand-in voice 44 checks (silent, failing, interrupted and missing voice included), queue-v4 UI 172/172, ui-check PASS. Staging: snooze, undo, approve, undo on TEST row 3, all confirmed by the Hub.
NOT verified: a real voice on a real S23 Ultra, car Bluetooth, and whether reading goes on behind Maps or with the screen off (likely not; see Known gaps).
Already red on main before this, not touched: `manual-verify-queue-how-ui.mjs` ("Details holds the full how sentence").
## Pre-build gate
Shapes: `ui list write`. Brett answered: big buttons in the player; phone voice first, audio file only if it cuts out behind Maps; next pages are work order details and Tasks.
N / Known gaps: spoken commands (next step, after a truck test); audio-file version that plays behind Maps (only if needed); the weekly Optimizer list on the Proposals tab has no Listen; no voice picker (the phone's own text-to-speech setting decides).
Defaults taken: Snooze from the player uses 21 days and records "snoozed while listening" instead of asking for a typed reason. 64px buttons, over the 52px standard, because they are thumbed in a car mount.
Companion actions included: undo (B5), double-tap guard (B17), failed save shown and spoken (C3), next item in the order on screen (B27).
## Late requests
None yet.
## FEATURE_LOG
**[FL-20261225-listen-button]** Listen player. Regression rules: (1) only the picked item is read; (2) text goes to the voice in pieces of 200 characters or less and Pause is cancel plus remember, because Android Chrome has no working pause() and can stop long text with no event; (3) a voice that does not start or stops is shown on the player and reported, never silent; (4) a failed save is spoken and shown, buttons stay; (5) Merge and decision answers always need a second tap; (6) class C cards get no player buttons; (7) the page does not reload while the player is open. Tests: `test/listen-button.test.mjs`, `test/manual-verify-listen-ui.mjs`.
