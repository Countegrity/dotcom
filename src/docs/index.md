---
title: Overview
section: Getting Started
order: 1
---

Countegrity Community Edition is the open-source [Red](https://github.com/Cog-Creators/Red-DiscordBot)
cog that enforces the count in Discord "counting gimmick" channels,
idempotently: the channel log is re-derived periodically, and recent history
on every new addition.

> Countegrity Enterprise ships with a private, gated documentation portal.
> Enterprise docs never appear on this site; talk to sales for access.

## How it works

- **Live check**: every new message is validated on arrival; anything that
  breaks the sequence is deleted with a short notice.
- **Catch-up**: a bounded replay of the recent log runs after every new
  addition, so the checkpoint never trusts messages blindly.
- **Audit**: the whole log is re-derived in bounded sections on a rolling
  daily rotation, so a count deleted or edited while the bot was offline
  surfaces as the rotation reaches it.
- **Clean channel**: rejection notices delete themselves after 30 seconds;
  other bot messages are swept by the next catch-up or audit pass, so over
  time the channel holds only the clean count sequence.
- **Repair**: a deleted count below the newest accepted count is a permanent
  hole. The cog posts a notice with a Confirm repair button; every other
  user or webhook message is blocked until an admin (checked on the click)
  confirms, deleting everything after the last intact count so the sequence
  resumes there.
- **Edits**: editing a count below the newest breaks the sequence the same
  way, but reversibly: the notice clears itself once the message reads as
  its count again. Editing the newest count rolls back automatically instead.

See the [verification model](reference/verification) for the full mechanics:
chunk sizes, rate limits, tail draining and notice timers.

## What counts

In a counting channel, every message must be:

1. from a user; bot messages and Discord system messages are ignored, and
   webhook messages never count and are deleted like any other break,
2. exactly the previous count plus one; the sequence always starts at 1,
3. from a different person than the last count; an admin can accept
   same-author increments up to a count with `[p]count allowsame before
   <count>` (see the [command reference](reference/commands)),
4. the number and nothing else: no embeds, attachments, stickers, replies,
   polls or activity (reactions are always ignored). The number itself is
   strict too: no sign, separators, zero-padding, whitespace or Unicode digit
   lookalikes.

Any other user or webhook message is deleted on arrival with a short notice
naming the author, so the break is attributed on the spot. Message text is
never repeated; only a message that is a plain integer shows that number.

## Where to go next

- [Install the cog](getting-started/installation)
- [Enable your first channel](getting-started/enabling-a-channel)
- [Verification model](reference/verification)
- [Command reference](reference/commands)
- [Data and privacy](reference/data-and-privacy)