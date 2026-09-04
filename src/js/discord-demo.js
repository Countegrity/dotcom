// Countegrity Discord chat demo.
//
// Renders an animated, Discord-styled chat that shows counting integrity
// violations being caught and fixed. Works with the markup in
// src/_includes/components/discord-chat.vto; each `.dc-frame` gets a
// timeline from SCENES below, keyed by its data-scene-frame id.
//
// Behaviors:
// - The hero frame plays its single comprehensive sequence the first time
//   it scrolls into view; the replay button restarts it.
// - Mini feature-row demos rest in their finished state; the row's "See it
//   in action" button rolls the scene from the start.
// - prefers-reduced-motion renders every finished state instantly.

(() => {
  const demos = document.querySelectorAll(".discord-demo");
  if (!demos.length) return;

  const reducedMotion =
    globalThis.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // Discord-style default avatar colors, keyed by handle.
  const AUTHORS = {
    avery: "#e66aa2",
    jasper: "#57b7f1",
    mika: "#ffc266",
    elle: "#c9a1ff",
    rio: "#6ee7a8",
  };

  // The full Countegrity mark (mark.svg, light-theme colors) for the bot
  // avatar. Fetched once and reused, so the demo stays in sync with the
  // source asset without templating this file.
  const LOGO_MARK = fetch("./mark.svg")
    .then((
      res,
    ) => (res.ok ? res.text() : Promise.reject(new Error(res.status))))
    .catch(() => "");

  const CLOCK_ICON =
    '<svg class="dmsg-system-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>';

  const SCENES = {
    // The comprehensive hero sequence: one session that plays out all three
    // enforcement stories in a single narrative flow — a wrong count removed
    // on arrival, an edited mid-log count restored by its author, and a
    // deleted mid-log count frozen until an admin confirms the wipe.
    "hero": {
      caption:
        "A wrong count is removed on arrival, an edited mid-log count is restored by its author, and a deleted count pauses the channel until an admin confirms. The ledger stays clean and provable through it all. (Illustrative transcript: Countegrity posts plain-text notices.)",
      steps: [
        // Act 1 — live check: a wrong count is deleted on arrival and the
        // sequence carries on once the right count lands.
        {
          type: "system",
          text:
            "Countegrity started watching <em>#counting</em>. Next count: 487.",
          delay: 200,
        },
        { type: "msg", author: "avery", content: "487", delay: 900 },
        { type: "msg", author: "jasper", content: "488", delay: 1200 },
        { type: "typing", author: "mika", delay: 1600 },
        {
          type: "msg",
          ref: "bad",
          author: "mika",
          content: "490",
          violation: true,
          delay: 1800,
        },
        {
          type: "deleted",
          ref: "bad",
          message: "The message from <strong>mika</strong> was deleted.",
          delay: 800,
        },
        {
          type: "embed",
          ref: "notice",
          color: "#f23f42",
          title: "Counted out of sequence",
          desc: "Expected 489, got 490. Message deleted. Next count: 489.",
          footer: "Live check",
          delay: 900,
        },
        { type: "msg", author: "elle", content: "489", delay: 1400 },
        // A valid count clears the standing notice on arrival.
        { type: "resolve", ref: "notice", delay: 400 },
        { type: "msg", author: "jasper", content: "490", delay: 1000 },

        // Act 2 — tamper-proof history: a mid-log message is rewritten by
        // its author and the bot catches it on the spot; restoring the
        // number clears the notice and counting resumes.
        { type: "msg", author: "avery", content: "491", delay: 1100 },
        { type: "msg", author: "mika", content: "492", delay: 1000 },
        { type: "msg", ref: "edited", author: "elle", content: "493", delay: 1000 },
        { type: "msg", author: "jasper", content: "494", delay: 1000 },
        // The ledger moved past 493, so the rewrite is a mid-log hole the
        // author can undo, not an automatically enforced tip edit.
        { type: "edit", ref: "edited", content: "4930", delay: 1400 },
        {
          type: "system",
          text:
            "<strong>elle</strong> edited 493 to read 4930.",
          delay: 900,
        },
        {
          type: "embed",
          ref: "notice2",
          color: "#f23f42",
          title: "Count 493 was edited",
          desc:
            "Count 493 is bound to its exact message, so the rewrite surfaces on the spot. <strong>elle</strong> can edit it back to 493 with nothing else attached and counting resumes; an admin can confirm the truncation instead.",
          footer: "Mapped to its message",
          button: "Confirm repair",
          delay: 1100,
        },
        {
          type: "system",
          text: "<strong>elle</strong> edits the message back to 493.",
          delay: 950,
        },
        { type: "edit", ref: "edited", content: "493", delay: 1100 },
        { type: "resolve", ref: "notice2", delay: 500 },
        {
          type: "embed",
          color: "#23a55a",
          title: "Repair resolved",
          desc:
            "Count 493 reads as 493 again, so the notice was removed. Next count: 495.",
          footer: "Author-reversible",
          delay: 1100,
        },
        { type: "msg", author: "avery", content: "495", delay: 1100 },
        { type: "msg", author: "mika", content: "496", delay: 1000 },
        { type: "msg", author: "elle", content: "497", delay: 900 },

        // Act 3 — admin-confirmed repair: the counts are accepted, then a
        // mid-log count is deleted while Countegrity is offline, the audit
        // pass re-derives the log from scratch and spots the hole, and the
        // channel stays frozen until an admin confirms the wipe.
        { type: "divider", label: "Later that day", delay: 900 },
        { type: "msg", author: "jasper", content: "498", delay: 1000 },
        {
          type: "msg",
          ref: "hole",
          author: "avery",
          content: "499",
          delay: 1100,
        },
        { type: "msg", ref: "post", author: "mika", content: "500", delay: 1100 },
        // The ledger recorded 498-500, then the bot went offline and 499's
        // message vanished: the gap between 498 and 500 is the hole the
        // sequence cannot continue past.
        {
          type: "system",
          text: "Countegrity went offline for maintenance.",
          icon: "clock",
          delay: 1100,
        },
        { type: "deleted", ref: "hole", content: "499", delay: 1400 },
        {
          type: "system",
          text:
            "Countegrity is back online. The audit pass re-derives the log from scratch and spots the missing count.",
          icon: "clock",
          delay: 900,
        },
        {
          type: "embed",
          ref: "notice3",
          color: "#f23f42",
          title: "Repair needed",
          desc:
            "Count 499 is missing between 498 and 500, leaving a hole the sequence cannot continue past. The channel pauses: every message is deleted on arrival until an admin confirms the repair.",
          footer: "Audit pass · missing 499",
          button: "Confirm repair",
          delay: 1200,
        },
        {
          type: "msg",
          ref: "blocked",
          author: "elle",
          content: "501",
          delay: 1400,
        },
        // While a repair is pending every message is deleted on arrival,
        // even one that would otherwise be the next count.
        { type: "deleted", ref: "blocked", delay: 800 },
        { type: "confirm", delay: 1100 },
        { type: "resolve", ref: "notice3", delay: 400 },
        // The admin-confirmed wipe deletes the tail: 500 goes with it, so
        // the ledger is clean again and the sequence can resume at 499.
        { type: "remove", ref: "post", delay: 900 },
        {
          type: "system",
          text:
            "Repair confirmed by <strong>jasper</strong>. Everything after count 498 was deleted, including 500.",
          delay: 900,
        },
        {
          type: "embed",
          color: "#23a55a",
          title: "Repair complete",
          desc:
            "Channel truncated at 498. The ledger is clean and provable end to end. Counting resumes at 499.",
          footer: "Admin-confirmed repair",
          delay: 1200,
        },
        { type: "msg", author: "avery", content: "499", delay: 1200 },
        { type: "msg", author: "jasper", content: "500", delay: 1000 },
        { type: "msg", author: "elle", content: "501", delay: 900 },
      ],
    },

    // Compact scenes for the landing feature rows (mini variant): one scene
    // per feature, played inside a small chat window with no tabs. Each
    // finishes on the moment that proves the feature's claim.
    "feature-cleanup": {
      steps: [
        {
          type: "system",
          text:
            "Countegrity started watching <em>#counting</em>. Next count: 152.",
          delay: 200,
        },
        { type: "msg", author: "avery", content: "152", delay: 900 },
        { type: "typing", author: "mika", delay: 1200 },
        {
          type: "msg",
          ref: "bad",
          author: "mika",
          content: "154",
          violation: true,
          delay: 1400,
        },
        // Removed on arrival, attributed on the spot.
        {
          type: "deleted",
          ref: "bad",
          message: "The message from <strong>mika</strong> was deleted.",
          delay: 800,
        },
        {
          type: "embed",
          ref: "notice",
          color: "#f23f42",
          title: "Counted out of sequence",
          desc: "Expected 153, got 154. Deleted on arrival.",
          footer: "Live check · notice clears itself",
          delay: 900,
        },
        // A valid count clears the standing notice on arrival.
        { type: "msg", author: "elle", content: "153", delay: 1200 },
        { type: "resolve", ref: "notice", delay: 400 },
        {
          type: "system",
          text: "Notice cleared. The channel holds only the clean sequence.",
          delay: 600,
        },
        // The sequence carries on without anyone stepping in.
        { type: "msg", author: "jasper", content: "154", delay: 900 },
      ],
    },

    "feature-tamper": {
      steps: [
        { type: "msg", author: "avery", content: "65", delay: 800 },
        { type: "msg", author: "jasper", content: "66", delay: 900 },
        {
          type: "msg",
          ref: "edited",
          author: "mika",
          content: "67",
          delay: 900,
        },
        // The ledger accepts 67 and moves on to 68, then the bot goes offline
        // and the rewrite lands: when the pass runs, 67 is a mid-log hole
        // between 66 and 68, not the tip.
        { type: "msg", author: "elle", content: "68", delay: 900 },
        {
          type: "system",
          text: "Countegrity went offline for maintenance.",
          icon: "clock",
          delay: 900,
        },
        { type: "edit", ref: "edited", content: "670", delay: 1200 },
        {
          type: "system",
          text:
            "<strong>mika</strong> edited 67 to read 670 while Countegrity was offline.",
          delay: 900,
        },
        {
          type: "system",
          text: "Back online. The audit pass spots the edited count.",
          icon: "clock",
          delay: 1100,
        },
        {
          type: "embed",
          ref: "notice",
          color: "#f23f42",
          title: "Count 67 was edited",
          desc:
            "Count 67 is bound to its exact message, so the rewrite is caught instead of slipping into the state. <strong>mika</strong> can edit it back to 67 with nothing else attached and counting resumes.",
          footer: "Audit pass · mapped to its message",
          delay: 1000,
        },
        // Reversible: the author restores the number and the notice clears
        // itself, so the rewrite never slips into the state.
        {
          type: "system",
          text: "<strong>mika</strong> edits the message back to 67.",
          delay: 950,
        },
        { type: "edit", ref: "edited", content: "67", delay: 1100 },
        { type: "resolve", ref: "notice", delay: 500 },
        {
          type: "embed",
          color: "#23a55a",
          title: "Repair resolved",
          desc:
            "Count 67 reads as 67 again, so the notice cleared itself. Next count: 69.",
          footer: "Author-reversible",
          delay: 1100,
        },
        // The sequence resumes on its own.
        { type: "msg", author: "jasper", content: "69", delay: 900 },
      ],
    },

    "feature-repair": {
      steps: [
        { type: "msg", author: "avery", content: "202", delay: 800 },
        {
          type: "msg",
          ref: "hole",
          author: "jasper",
          content: "203",
          delay: 900,
        },
        // The ledger accepts 203 and moves on to 204, then the bot goes
        // offline and 203's message vanishes: the gap between 202 and 204 is
        // the hole the repair must close.
        { type: "msg", ref: "post", author: "mika", content: "204", delay: 900 },
        {
          type: "system",
          text: "Countegrity went offline for maintenance.",
          icon: "clock",
          delay: 900,
        },
        { type: "deleted", ref: "hole", content: "203", delay: 1000 },
        {
          type: "system",
          text: "Back online. The audit pass spots the missing count.",
          icon: "clock",
          delay: 900,
        },
        {
          type: "embed",
          ref: "notice",
          color: "#f23f42",
          title: "Repair needed",
          desc:
            "Count 203 is missing between 202 and 204, leaving a hole the sequence cannot continue past. The channel pauses: every message is deleted on arrival until an admin confirms the repair.",
          footer: "Missing 203 · count frozen",
          button: "Confirm repair",
          delay: 1100,
        },
        // Even a would-be correct count is deleted while the channel is
        // frozen, so nothing slips past the pending repair.
        {
          type: "msg",
          ref: "blocked",
          author: "rio",
          content: "205",
          delay: 1300,
        },
        { type: "deleted", ref: "blocked", delay: 800 },
        { type: "confirm", delay: 1100 },
        { type: "resolve", ref: "notice", delay: 400 },
        // The wipe deletes the tail, including 204, so counting resumes at 203.
        { type: "remove", ref: "post", delay: 700 },
        {
          type: "system",
          text:
            "Repair confirmed by <strong>elle</strong>. Everything after 202 was deleted. Next count: 203.",
          delay: 800,
        },
        { type: "msg", author: "jasper", content: "203", delay: 900 },
        { type: "msg", author: "mika", content: "204", delay: 900 },
      ],
    },
  };

  function el(tag, cls, html) {
    const node = document.createElement(tag);
    if (cls) node.className = cls;
    if (html !== undefined) node.innerHTML = html;
    return node;
  }

  function fmtTime() {
    return "Today at " +
      new Date().toLocaleTimeString([], { hour: "numeric", minute: "2-digit" });
  }

  function avatarEl(author, opts = {}) {
    const avatar = el(
      "span",
      "dmsg-avatar" + (opts.small ? " dmsg-avatar-sm" : ""),
    );
    if (opts.bot) {
      avatar.classList.add("dmsg-avatar-bot");
      avatar.setAttribute("aria-hidden", "true");
      LOGO_MARK.then((svg) => avatar.innerHTML = svg);
      return avatar;
    }
    avatar.style.background = AUTHORS[author] || "#5865f2";
    avatar.textContent = author.charAt(0).toUpperCase();
    return avatar;
  }

  function messageEl(author, content, opts = {}) {
    const li = el("li", "dmsg");
    if (opts.violation) li.classList.add("is-violation");
    li.style.setProperty(
      "--u",
      opts.bot ? "#b48cff" : AUTHORS[author] || "#5865f2",
    );
    li.appendChild(avatarEl(author, opts));
    const body = el("div", "dmsg-body");
    const head = el("header", "dmsg-head");
    head.appendChild(el("span", "dmsg-author", author));
    if (opts.bot) head.appendChild(el("span", "dmsg-bot-tag", "BOT"));
    head.appendChild(el("time", "dmsg-time", fmtTime()));
    body.append(head, el("div", "dmsg-content", content));
    li.appendChild(body);
    return li;
  }

  function embedEl(data) {
    const li = messageEl("Countegrity", "", { bot: true });
    const content = li.querySelector(".dmsg-content");
    const embed = el("article", "dmsg-embed");
    embed.style.setProperty("--embed", data.color || "#7f2aff");
    embed.appendChild(el("div", "dmsg-embed-bar"));
    const body = el("div", "dmsg-embed-body");
    const author = el("div", "dmsg-embed-author");
    author.append(
      avatarEl("Countegrity", { bot: true, small: true }),
      el("span", null, "Countegrity"),
    );
    body.appendChild(author);
    if (data.title) body.appendChild(el("div", "dmsg-embed-title", data.title));
    if (data.desc) body.appendChild(el("div", "dmsg-embed-desc", data.desc));
    if (data.footer) {
      body.appendChild(el("div", "dmsg-embed-footer", data.footer));
    }
    if (data.button) {
      // Visual prop only: the confirm action is driven by the timeline
      // ("confirm" step), matching the bot's admin-gated wipe button.
      const actions = el("div", "dmsg-embed-actions");
      actions.appendChild(el("span", "dmsg-embed-button", data.button));
      body.appendChild(actions);
    }
    embed.appendChild(body);
    content.appendChild(embed);
    return li;
  }

  function systemEl(text, icon) {
    const li = el("li", "dmsg-system");
    if (icon === "clock") li.appendChild(el("span", null, CLOCK_ICON));
    li.appendChild(el("span", null, text));
    return li;
  }

  function dividerEl(label) {
    return el("li", "dmsg-divider", label);
  }

  function typingEl(author) {
    const li = el("li", "dmsg dc-typing");
    li.appendChild(avatarEl(author));
    li.appendChild(el("div", "dc-typing-balls", "<i></i><i></i><i></i>"));
    return li;
  }

  const TERMINAL = new Set([
    "msg",
    "embed",
    "system",
    "deleted",
    "edit",
    "divider",
    "resolve",
    "remove",
  ]);

  function playFrame(frame, { instant = false } = {}) {
    const scene = SCENES[frame.dataset.sceneFrame];
    if (!scene) return;
    const list = frame.querySelector("[data-list]");
    const refs = new Map();
    const timers = [];
    frame._timers = timers;

    list.innerHTML = "";

    const clearTyping = () => {
      const typing = list.querySelector(".dc-typing");
      if (typing) typing.remove();
    };

    const scroll = () => {
      list.scrollTop = list.scrollHeight;
    };

    const apply = (step) => {
      if (TERMINAL.has(step.type)) clearTyping();
      switch (step.type) {
        case "msg":
          list.appendChild(
            messageEl(step.author, step.content, { violation: step.violation }),
          );
          if (step.ref) refs.set(step.ref, list.lastElementChild);
          break;

        case "edit": {
          const li = refs.get(step.ref);
          if (li) {
            const content = li.querySelector(".dmsg-content");
            if (content) {
              content.innerHTML = step.content +
                '<span class="dc-edited">(edited)</span>';
            }
          }
          break;
        }

        case "deleted": {
          const li = refs.get(step.ref);
          if (li) {
            li.classList.add("is-deleted");
            li.classList.remove("is-violation");
            const content = li.querySelector(".dmsg-content");
            if (content) {
              content.innerHTML = step.content || "(message deleted)";
            }
          }
          if (step.message) list.appendChild(systemEl(step.message));
          break;
        }

        case "system":
          list.appendChild(systemEl(step.text, step.icon));
          break;

        case "divider":
          list.appendChild(dividerEl(step.label));
          break;

        case "embed": {
          const li = embedEl(step);
          list.appendChild(li);
          if (step.ref) refs.set(step.ref, li);
          break;
        }

        // Remove a resolved repair notice (the bot deletes its own notice
        // message once the breach heals or the wipe is confirmed).
        case "resolve": {
          const li = refs.get(step.ref);
          if (li) li.remove();
          break;
        }

        // Remove a message outright (e.g. a tail count deleted by the
        // admin-confirmed wipe).
        case "remove": {
          const li = refs.get(step.ref);
          if (li) li.remove();
          break;
        }

        // An admin presses the "Confirm repair" button on the pending notice.
        case "confirm": {
          const buttons = list.querySelectorAll(".dmsg-embed-button");
          const button = buttons[buttons.length - 1];
          if (button) button.classList.add("is-pressed");
          break;
        }

        case "typing":
          list.appendChild(typingEl(step.author));
          break;
      }
      scroll();
    };

    const steps = scene.steps;
    let index = 0;

    const next = () => {
      if (index >= steps.length) return;
      const step = steps[index++];
      // Instant renders (the resting finished state, and everything under
      // prefers-reduced-motion) apply every step synchronously.
      if (instant || reducedMotion) {
        apply(step);
        next();
        return;
      }
      const timer = setTimeout(() => {
        apply(step);
        next();
      }, step.delay || 0);
      timers.push(timer);
    };

    next();
  }

  function resetFrame(frame) {
    if (frame._timers) {
      frame._timers.forEach(clearTimeout);
      frame._timers = [];
    }
    const list = frame.querySelector("[data-list]");
    list.innerHTML = "";
  }

  demos.forEach((root) => {
    const frames = Array.from(root.querySelectorAll("[data-scene-frame]"));
    const caption = root.querySelector("[data-caption]");
    const replay = root.querySelector("[data-replay]");

    // Feature-row demos rest in their finished state; the "See it in
    // action" button in the row replays the scene from the start.
    if (root.classList.contains("discord-demo--mini")) {
      frames.forEach((frame) => {
        playFrame(frame, { instant: true });
        frame._played = true;
      });
      return;
    }

    const frame = frames[0];
    if (!frame) return;

    const scene = SCENES[frame.dataset.sceneFrame];
    if (caption && scene) caption.textContent = scene.caption;

    if (replay) {
      replay.addEventListener("click", () => {
        resetFrame(frame);
        frame._played = false;
        if (reducedMotion || isInView(frame)) {
          playFrame(frame);
          frame._played = true;
        }
      });
    }

    // Play the hero the first time it scrolls into view.
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting && !frame._played) {
          playFrame(frame);
          frame._played = true;
        }
      });
    }, { threshold: 0.3 });
    observer.observe(frame);

    // Fallback for browsers without IntersectionObserver.
    if (!("IntersectionObserver" in window) && isInView(frame)) {
      playFrame(frame);
      frame._played = true;
    }
  });

  // The feature-row "See it in action" buttons roll their scene from the
  // start, back to the resting finished state.
  document.querySelectorAll("[data-play]").forEach((button) => {
    button.addEventListener("click", () => {
      const id = button.dataset.play;
      document.querySelectorAll(
        `.discord-demo--mini [data-scene-frame="${id}"]`,
      )
        .forEach((frame) => {
          resetFrame(frame);
          playFrame(frame);
          frame._played = true;
        });
    });
  });

  function isInView(node) {
    const rect = node.getBoundingClientRect();
    return rect.top < globalThis.innerHeight && rect.bottom > 0;
  }
})();
