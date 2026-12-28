---
title: Enable a channel
section: Getting Started
order: 3
---

## What setchannel does

`[p]count setchannel` enables counting in the channel you are in, or in the
channel you pass. It first verifies the bot's Message Content intent and
permissions in the channel, then reads the whole existing log and derives the
checkpoint from it.

Enabling is accepted only when the channel holds no user messages (it is
empty, or has only bot, webhook or Discord system messages), or its user
messages replay as a clean sequence from 1. Bot, webhook and Discord system
messages are ignored by this check. Any non-counting user message at setup,
such as plain chatter or missing first counts, refuses the enable and deletes
nothing, so an accidental enable never wipes a busy channel. Same-author
repeats are not an exception: the enable refuses them too.

The command's own invocation message is ignored by the check, so running it
in the target channel works. An earlier `count setchannel` command left in
the channel is not ignored, so delete it before retrying.

The check reads every message in the log, oldest first, however long the
channel is. On a large channel that takes a while: the command posts one reply
and edits it with the progress ("N messages read"), and the same message
carries the outcome once the check is done.

The check also takes in what happens while it runs. A count posted meanwhile is
kept, so the enabled checkpoint sits at the channel's true tip. If a counted
message was deleted or edited, or a rule-breaking user message appeared, the
enable refuses and asks you to run the command again: the log the check proved
is no longer the log the channel holds. Nothing is deleted in either case.

> Without the Message Content intent the API returns empty content for every
> message, so counts cannot be verified. `[p]count setchannel` checks the
> intent before anything else and refuses to enable the channel while it is
> off; nothing is enabled or deleted in that case. Turn the intent on, restart
> the bot, and run the command again.

When the enable is refused, the reply says why. A log that is not a clean
sequence comes with the offending messages: a breakdown by rule plus jump
links, capped so the reply fits in one message. An unreadable log, a dropped
connection during the check, or a log that changed under it asks you to run the
command again.

## After enabling

- `[p]count status` shows the current count, the next expected value, the last
  counter, the ledger size and any pending repair notice.
- `[p]count removechannel` disables counting and deletes the channel state.

See the [command reference](../reference/commands) for details.