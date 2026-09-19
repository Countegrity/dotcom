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

Enabling is accepted only when the channel is empty, or its whole log replays
as a clean sequence from 1. Any non-counting message at setup, such as plain
chatter or missing first counts, refuses the enable and deletes nothing, so
an accidental enable never wipes a busy channel.

The check reads every message in the log, oldest first, however long the
channel is. On a large channel that takes a while: the command posts one reply
and edits it with the progress ("N messages read"), and the same message
carries the outcome once the check is done.

The check also takes in what happens while it runs. A count posted meanwhile is
kept, so the enabled checkpoint sits at the channel's true tip. If a counted
message was deleted or edited, or a rule-breaking message appeared, the enable
refuses and asks you to run the command again: the log the check proved is no
longer the log the channel holds. Nothing is deleted in either case.

One exception: a channel whose log is a clean sequence from 1 except for
same-author increments (for example, one previously counted under a bot that
allowed repeats) is enabled anyway. Those increments are kept as-is and the
author lock is frozen at the current count, so alternation is enforced from the
next count on; the enable reply says so explicitly.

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