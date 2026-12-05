# Incoming game data

This branch is a dedicated inbox for new game captures. Upload new files here; do not upload them to `main` or `automation-v1`.

## Upload locations

- `incoming/game-source/` — fresh game bundle/source extracts, including the TXT export from the bot.
- `incoming/income-calibration/` — the bot's income calibration TXT report.
- `incoming/diagnostics/` — optional runtime diagnostics or error reports.

## Upload rules

1. Keep every capture. Do not replace an older upload.
2. Use a unique, sortable filename, preferably `YYYY-MM-DD_HH-MM_description.txt`.
3. If several files belong to one capture, give them the same timestamp prefix and distinct descriptions.
4. Add a short note in the commit message describing the game update/build if known.
5. Do not upload passwords, cookies, access tokens, session data, or other credentials.
6. The analysis process will compare each new capture with the latest analyzed baseline and preserve historical findings.

## Current intake

Waiting for the first post-update game source export and income calibration report.
