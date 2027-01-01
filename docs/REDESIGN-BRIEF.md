# Redesign brief

This is the brief for the session that redesigns quorralyne.com. Read `docs/HANDOFF.md` and `docs/additional-events.md` before you start. Heather wants to see ideas before anything is built for real.

## Background

- This repo is the live site, https://www.quorralyne.com, served by GitHub Pages from `main`. It is a plain HTML and CSS port of a Wix site from 2017.
- The content is in `data/*.json`. The appearances data stops in 2019. `docs/additional-events.md` lists the speaking events since late 2025 and is the source for recent appearances.
- Heather Downing is a developer advocate, speaker and software engineer with ten years of conference talks. Her recent work is on how AI agents use data, memory and MCP. Her current tagline is "Developer Advocate / Founder @ VennApps".

## What she wants

A modern, creative site that feels like her and that shows more than it tells. The current site is wordy and dated. A visitor should understand who she is and what she does within five seconds, mostly from what they see.

## Step 1: research

Look at the personal sites of developers and researchers working in AI today, and at how companies like Anthropic and OpenAI present themselves. Note what makes the good ones work: type, space, motion, and how they show work instead of describing it. Tell Heather in a few lines what you took from this. Use it as a standard of craft. Do not copy anyone's layout, colors, fonts, illustrations or words.

## Step 2: at least three ambitious directions, as screenshots

Build each direction as a real, working home page prototype in its own folder on a branch, then show Heather screenshots of each one at desktop width and at phone width. She wants to react to pictures, not descriptions.

- Make the directions different from each other in concept, not only in color. Be ambitious. One idea that goes too far is worth more than three safe ones.
- At least one direction should be built around her personality and not around industry convention. See "About Heather" below.
- Under each set of screenshots, write two or three sentences: the idea, and what it would be like to use.
- Use her real content and her own photos. In `assets/img`, the files `home-hero.jpg`, `bio.jpg`, `contact.jpg`, `experience.jpg`, `appearances.jpg`, `presentations.jpg` and `media-*` are hers. The `talk-*` and `article-*` files are stock photos, so do not build a direction around them. Do not use placeholder text.

Then stop and wait for her to choose, combine or reject.

## Content rules for every direction

- Cut the words hard. Use short lines and plain language, with no marketing voice. Every word should matter.
- Show, then tell. Present talks as a visual timeline or map, use videos and slides where they exist, and present projects as things a visitor can see or try. Keep a small amount of text where it earns its place.
- Speaking is the heart of the site. Make ten years of events easy to take in at a glance, with recent ones first.
- Do not show her city. "USA" is the most specific location allowed.
- Use no em dashes and no emoji in any site copy.
- Keep the site fast, accessible and good on a phone. Keep it static, so it still deploys on GitHub Pages.

## About Heather, for the personality direction

Parts of this section were inferred from her public profiles. Confirm it with her before you design from it.

- Her long-time tagline is "Staying Curious."
- She believes in saying less. She is direct and a little dry.
- She is a science fiction fan. Her handle and old blog name nod to a well-known science fiction film. Take the mood from this if it helps. Do not use any franchise's imagery, characters, logos or names.
- She loves building things for the fun of it, and she is in a playful, experimental phase with AI tools.
- Ask her up to five short questions if you need more to go on. Ask before you start designing, not after.

## Working rules

- Never push to `main`. `main` is the live site. Work on the `redesign` branch or a branch made from it.
- This repository is public. Do not commit private notes, email content, travel details or anything else Heather has not said is public.
- Ask before you add any paid service or third-party dependency.
- If something in the data looks wrong or out of date, ask Heather. Do not invent facts about her.

## Later phases, after she picks a direction

1. Update `data/appearances.json` from her public Sessionize profile and from `docs/additional-events.md`.
2. Build every page from the data files, and add a scheduled refresh from Sessionize if Sessionize offers an official API for it.
3. Finish the chosen design across all pages, and give her a preview she can open on her phone before anything goes to `main`.
