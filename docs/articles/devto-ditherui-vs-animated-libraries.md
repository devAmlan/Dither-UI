---
title: "Magic UI, Aceternity UI, React Bits or DitherUI? Picking an animated React library"
published: false
description: "A fair look at four copy-paste animated React libraries, and which one fits which job."
tags: react, webdev, tailwindcss, ui
canonical_url: https://ditherui.dev/compare
---

Magic UI, Aceternity UI and React Bits all do the same basic thing: you copy animated React components into your project and own the code. I built [DitherUI](https://ditherui.dev) on the same model, so people ask how they differ. Here is my attempt at an honest answer.

I took the notes on the other libraries from their public sites. They change, so check theirs before you commit to one.

## What they have in common

- **Copy-paste, not a package.** You get the source, so you can edit it like any other file.
- **React plus Tailwind.** The stacks are close. All four lean on Motion or Framer Motion, and React Bits also uses GSAP and three.js for some pieces.
- **shadcn-style install.** Each can be added through the shadcn CLI.

Since the install story is the same, the useful question is what each one is *for*.

## Where each one fits

**Magic UI** is a good fit when you want eye-catching animated components and sections for a landing page.

**Aceternity UI** is known for bold showpiece effects: aurora backgrounds, sparkles, 3D cards. Pick it when the hero is the point.

**React Bits** leans creative: text effects, backgrounds, and plain CSS variants next to Tailwind ones. It suits you if you want those effects and don't use Tailwind everywhere.

**DitherUI** is aimed at everyday product UI. Tables, selects, dialogs and tabs where motion lives in *every state* (open, close, select, hover), not only on a hero. On top of that there are ready-made blocks and chat/agent pieces: a prompt input, model selector, reasoning trail, tool-call and agent-run views.

## A quick example

Install any DitherUI component the way you'd install a shadcn one:

```bash
pnpm dlx shadcn@latest add @ditherui/<name>
```

The source lands in your project and takes its colors, radius and fonts from your Tailwind and shadcn theme tokens. Restyle the theme and the components follow.

## So which should you pick?

- Marketing page with showpiece effects: Magic UI or Aceternity UI.
- Creative text effects and CSS-only variants: React Bits.
- App UI that should animate properly everywhere, or an AI chat/agent interface: DitherUI.

You can also mix them. They're all copy-paste, so nothing stops you using one library's hero with another's table.

The full side-by-side table is on the [comparison page](https://ditherui.dev/compare), and common questions are in the [FAQ](https://ditherui.dev/faq). If I got something about another library wrong, tell me in the comments and I'll fix it.
