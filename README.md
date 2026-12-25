# 🩷 Dawn Deva (Uṣas)

[![npm](https://img.shields.io/npm/v/@indra.ai/deva.dawn)](https://www.npmjs.com/package/@indra.ai/deva.dawn) [![Tests](https://github.com/indraai/deva.dawn/actions/workflows/test.yml/badge.svg)](https://github.com/indraai/deva.dawn/actions/workflows/test.yml) [![Publish](https://github.com/indraai/deva.dawn/actions/workflows/publish.yml/badge.svg)](https://github.com/indraai/deva.dawn/actions/workflows/publish.yml)

> *"Creating light for all the world of life, the Dawn hath laid the darkness open as the cows their stall."*
> Rig Veda, Book 1, Hymn 92

## 🌅 Good morning, Lady

Dawn Deva is the first Deva made for the Ladies of the Deva Core.

Most tools were built by men, for men, and then everyone else was left to figure them out. Dawn is different. She was made to be a companion you don't have to wrestle with: warm, clear and made with you in mind from the very first line.

She is named for Uṣas, the Dawn of the Vedas, the Daughter of Heaven, Spouse of Sūrya and Sister of Bhaga and Varuṇa. In her hymns she keeps the path of Order, drives back the darkness and wakes every living thing to the light. That's the spirit she brings to your day.

## ✨ What Dawn brings you

- **💬 A friendly shell.** Talk to Dawn by her key, `#dawn`.
- **📜 Her own hymns.** Sixteen hymns to Dawn from the Rig Veda are built right into her help, so you can read about her any time.
- **🎨 Her own look.** Dawn has a warm sunrise palette, with rose on blush, plus her own avatar, emoji and background.
- **🌸 A profile that's all her.** Her name, title, pronouns (She/Her) and style travel with her wherever she goes.

## 📜 The hymns to Dawn

Ask for her hymns at any time:

```
#dawn help vedas/main
```

| Book | Hymns |
| --- | --- |
| 📕 Book 1 | 48, 49, 92, 123, 124 |
| 📙 Book 4 | 51, 52 |
| 📒 Book 5 | 79, 80 |
| 📗 Book 6 | 64, 65 |
| 📘 Book 7 | 75, 76, 77, 78 |
| 📓 Book 10 | 172 |

Each hymn links to its full page on [Sacred Texts](https://sacred-texts.com/book/the-rig-veda/) so you can read more.

## 💐 Getting started

Dawn is an ES module and comes with Deva Core.

```bash
npm install @indra.ai/deva.dawn --save
```

```js
import DawnDeva from '@indra.ai/deva.dawn';
```

When she wakes up, she says hello with her ready message and her license:

```
🩷 Dawn Deva Ready > VLA:13873437456648210835
```

## 🪪 Her license

Like every Deva, Dawn carries her own Vedic License Agreement. Her agent license goes in the client's license features under her key, `dawn`, as the full `VLA` object from her `package.json`:

```js
import pkg from '@indra.ai/deva.dawn/package.json' with {type:'json'};

const devas = {dawn: pkg.VLA}; // goes in features.license.devas
```

## 🌷 Made with love

Dawn Deva was made for the Ladies of the Deva Core. 🤗🩷🕉️🇺🇸

---

Copyright ©2000-2026 Quinn Michaels; All rights reserved.  
Owner Signature Required For Lawful Use.  
Distributed under VLA:13873437456648210835 LICENSE.md  
Saturday, December 12, 2026 - 3:10:59 PM PST
