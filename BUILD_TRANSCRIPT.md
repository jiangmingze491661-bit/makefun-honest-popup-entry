# Build transcript (isolated)

Task: Restart Required to Update: The Honest One-Line Popup. Write one honest line (at most 199 characters) for a restart-required popup; a program writes it to /output/entry.txt.

Process: The brief asks for plain honesty over cleverness. Drafts were checked for three things a real popup owes the reader: what happens, how long it takes, and what does not change. The final line states the action, the approximate time, that the app closes, and that nothing else changes.

Final line: Restart now to finish this update — it takes about two minutes, closes this app, and changes nothing else.

Implementation: entry.mjs creates /output if needed and writes the line plus a trailing newline to /output/entry.txt. Run with: node entry.mjs
