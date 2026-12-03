import { mkdirSync, writeFileSync } from 'node:fs'

// The One Percent Excuse — a laptop's dying words at 1% battery.
// One line, first person, concrete numbers (1%, 47 minutes), twist lands
// on a named human: Rani, renaming her file one more time.
// Kept under 120 characters: the tie-break favours fewer bytes, then an
// earlier submission, so every word here has to earn its place.
const line =
  "Tell Rani I held 1% for 47 minutes just to watch her type 'final_FINAL_v9' one more time."

mkdirSync('/output', { recursive: true })
writeFileSync('/output/entry.txt', line + '\n', 'utf8')
