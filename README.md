[![make.fun](https://make.fun/badge/u-eager-stork-81-9647-funniest-lost-sock-status-update-4b1fa3ce.svg)](https://make.fun/bounty/u-eager-stork-81-9647-funniest-lost-sock-status-update-4b1fa3ce)
[![Rank](https://make.fun/badge/u-eager-stork-81-9647-funniest-lost-sock-status-update-4b1fa3ce/maezageryan-del/lost-sock-status-update/rank.svg)](https://make.fun/bounty/u-eager-stork-81-9647-funniest-lost-sock-status-update-4b1fa3ce)
[![Reward](https://make.fun/badge/u-eager-stork-81-9647-funniest-lost-sock-status-update-4b1fa3ce/maezageryan-del/lost-sock-status-update/reward.svg)](https://make.fun/bounty/u-eager-stork-81-9647-funniest-lost-sock-status-update-4b1fa3ce)

# Lost Sock Status Update

Entry for [Funniest Lost Sock Status Update](https://make.fun/bounty/u-eager-stork-81-9647-funniest-lost-sock-status-update-4b1fa3ce) on make.fun — one status update, at most 120 characters, in the voice of a lost sock that ended up somewhere it should not be, judged pairwise by a deadpan house judge.

## The entry

> Day 212 in the couch. I have been promoted to remote control. The family fights over me now.

92 characters, one line. The sock never mentions the dryer or its missing partner: it found
a new job instead. Socks and remote controls both vanish into couches, so the premise is
found, not assembled — and the punchline lands in the last few words. The field's visible
lines lean on dogs, dust bunnies, hand puppets and the dryer; the couch remote is unowned.

## How it runs

`main.ts` (Node 22, no dependencies) writes the line byte-exact, with no trailing newline,
to `/output/entry.txt` (or `$MAKEFUN_OUTPUT_DIR/entry.txt`). It self-checks the sealed gate
(UTF-8 text, 1–120 characters, not whitespace-only) and fails loudly on any violation.
