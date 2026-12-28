---
title: Commands
section: Reference
order: 1
---

The setup commands and `allowsame` require Manage Messages (or administrator);
`status` is open to everyone. There is no manual state-editing command: the
checkpoint is always derived from the log, and the only repair is the
admin-confirmed wipe.

| Command | Effect |
|---|---|
| `[p]count setchannel [#channel]` | Enable counting (default: the channel you are in). Verifies the Message Content intent and the bot's permissions, then validates the whole existing log and derives the checkpoint from it; the command's own invocation message is ignored by the check and the reply is edited with the progress while a long log is read. Bot, webhook and system messages are ignored by the check; refused when the user messages are not a clean sequence from 1, and when messages changed in the channel while the check ran; nothing is deleted on refusal. |
| `[p]count removechannel` | Disable counting and delete this channel's state, including any pending repair notice. In a counting channel its invocation message is deleted too. |
| `[p]count allowsame [before <count>\|off]` | Control the author lock. `before N` accepts same-author increments for counts up to and including N (for example, single-account testing) and enforces alternation from N+1 on; the limit can only be raised from the current count. `off` is a shortcut for `before 0` (in a live channel that only works while the count is still 0, since the limit cannot be lowered). A bare call with no arguments shows the current setting; a bare number is not accepted. Inside a counting channel the command line is deleted on arrival and the reply is a transient notice, like a rejection message. |
| `[p]count status` | Show current count, next expected, last counter, ledger size, pending repair notice and permission warnings. Inside a counting channel the invocation is deleted and the reply is a transient notice. |

Aliases: `[p]count disable` (removechannel), `[p]count show` (status) and
`[p]count allow-same-author` (allowsame).
