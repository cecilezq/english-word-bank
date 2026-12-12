# English word bank / 英语词汇库

A business English word bank for renewable energy operations and maintenance (O&M), management, and finance work. Any AI assistant can read these files and use them to coach and quiz the learner.
面向新能源运维、管理和财务工作的商务英语词汇库。任何 AI 助手都可以读取这些文件，用来辅导和考查学习者。

## Files / 文件

| File | What it is |
|---|---|
| `words.csv` | Every word: English, Chinese, a work example, accepted answers, tip, past mistakes, and current status (`new`, `review` = review again, `known`). Updated daily. / 全部词汇及当前掌握状态，每天更新。 |
| `mistakes.md` | Mistake notebook: what was answered wrong, why, and a memory tip. / 错题本：答错了什么、为什么、记忆提示。 |
| `coach-skill.md` | How to coach: six modes (correct, how do I say, prepare, role-play, quiz, learn from today), a work glossary, and role-play scenarios. / 辅导方法：六种模式、工作词汇表和情景对话库。 |
| `english-word-bank.html`, `index.html` | Flashcard and quiz app. Open it in any browser; it loads the latest `words.csv`. Progress is saved in that browser. / 背单词和测验应用，任何浏览器都能打开，自动加载最新词汇，进度保存在该浏览器。 |

## Open the app / 打开应用

https://cecilezq.github.io/english-word-bank/ (`index.html` is the same app as `english-word-bank.html`. / 与 `english-word-bank.html` 是同一个应用。)

## For AI assistants / 给 AI 助手

1. Read `coach-skill.md` and follow it.
2. Read `words.csv` and `mistakes.md`.
3. When asked to quiz ("quiz me", "考考我"), start with words whose `status` is `review`, then words with `misses` above 0, then `new` words.
4. Explain in English first, then Chinese.
5. You can't edit these files. At the end, list results and any new words under "Update for my word bank / 更新我的词库" so they can be synced.

Raw file links / 原始文件链接:
- https://raw.githubusercontent.com/cecilezq/english-word-bank/main/coach-skill.md
- https://raw.githubusercontent.com/cecilezq/english-word-bank/main/words.csv
- https://raw.githubusercontent.com/cecilezq/english-word-bank/main/mistakes.md

## Prompt to paste into any AI / 可直接粘贴给任何 AI 的提示语

> Read https://raw.githubusercontent.com/cecilezq/english-word-bank/main/coach-skill.md, https://raw.githubusercontent.com/cecilezq/english-word-bank/main/words.csv and https://raw.githubusercontent.com/cecilezq/english-word-bank/main/mistakes.md. Then quiz me with 10 questions, starting with my review words.

## Sync / 同步

Claude updates `words.csv` and `mistakes.md` every evening (Malaysia time) with `scripts/sync.js`. / Claude 每晚（马来西亚时间）用 `scripts/sync.js` 更新词库和错题本。
