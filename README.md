# Agent Trail

An independent companion to [*Agentic Engineering* by Addy Osmani](https://learning.oreilly.com/library/view/agentic-engineering/0642572392291/preface01.html). The 18 lessons follow the five parts of the O’Reilly Early Release. Its chapter order may change.

## How to use it

Open [index.html](./index.html) in your browser. On GitHub, download the raw HTML file first. All the exercises and artwork work offline. The book links require an internet connection and O’Reilly access.

1. Start with lesson 1 or choose the chapter you’re reading. Take the “While reading” question to the book.
2. Work through a decision about Harbor, a fictional ferry timetable app. Try the case, use the feedback and retry if needed. A correct answer completes the lesson.
3. Try the related lab, then answer the flashcards from memory. Use the **Still learning** deck to revisit missed cards.
4. Keep field notes on your own project. Finish with the five-change audit and export your notebook as Markdown.

Progress, lab settings and notes live in your browser. Local files and a hosted website can use separate storage. Export before moving between them or clearing browser data. The Markdown file is a readable copy of your notes and progress totals. There is no account or cloud sync.

## Five experiments

- Choose how closely to supervise work based on its consequences, reversibility and available checks.
- Run timetable examples against a reference function and four deliberately faulty implementations. Find a small suite that catches all four.
- Assign an interface, parallel tasks and an independent integration review.
- Simulate a background worker with missing evidence, repeated failures and a fixed spending cap.
- Adjust work intake and review time to avoid a growing backlog. The time estimates are illustrative.

## Editing the site

Edit the files under `src/`. Rebuild and run the checks from this directory with Node.js. No packages need to be installed.

```sh
node build.cjs
node test.cjs
```

Commit the regenerated `index.html` alongside edits to the source. It is the complete static site and uses hash navigation so it works at a project subpath.

- `course.js` holds the original cases, prompts and 36 flashcards.
- `labs.js` contains the experiments and grading rules.
- `app.js` handles navigation, progress, flashcards and the notebook.
- `template.html` and `base.css` define the page and its layout. The two WebP illustrations are embedded at build time. Their generation prompts are in the template.

This guide uses original examples. The book text is available through the publisher.
