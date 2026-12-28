# Voice to text keeps every word — 2026-12-28 — branch `fix/voice-to-text-keeps-words` (cut from main tip 0b62759), PR to main, merged: no
## CURRENT
Brett (Dec 28): "every time I would stop and say something like period ... the text would be deleted and then it would start again". Cause: the copied Aug 18 block read only the newest phrase (`e.resultIndex`) and wrote it over the rest, so each pause removed the sentence before it. Same code on the Hub, vendor, tenant and owner pages; Scope Creator had its own copy of the same mistake.
Now one shared file, `rc-voice.js`, reads the whole list every time. Also: Android's repeated phrases are folded; comma / period / question mark / new paragraph are typed as punctuation; listens in Spanish on a Spanish page; typing during dictation is kept; a sent or closed form stops the mic; a blocked or lost mic says so under the box.
Not changed: `field-inspect.html` (its own code already keeps finished phrases) and `tasks-app.js` (one phrase per tap).
Verified: `test/voice-to-text.test.mjs` (15) and a browser run of the real pages with a stand-in recognizer. Not verified: a real voice on a real phone, and the Spanish wording by a native speaker.
## Pre-build gate
Shapes: `ui`. No money, text, login or Worker change. Items that are N: the mic button keeps its small size (24px, unchanged here); "period" in the middle of a phrase stays a word (so "a period of time" is right).
## Late requests
None yet.
## FEATURE_LOG
**[FL-20261228-voice-to-text]** `rc-voice.js` is the only microphone-button code. Regression rules: (1) a pause or a finished phrase never removes earlier words; (2) a new page loads the file, never a copy; (3) a mic that stops by itself says why; (4) vendor messages have Spanish.
