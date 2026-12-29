# Saved jobs that fit your break

[Open the live prototype](https://saved-jobs-time-fit-7k4m.resourcefulsouffle5.chatgpt.site)

## 1. The student problem

A student has 15 minutes before class. One saved internship closes tonight and needs two short answers. Another closes tomorrow and requires a cover letter. A deadline alone can't tell the student which one they can finish. [Handshake already offers deadline reminders](https://support.joinhandshake.com/hc/en-us/articles/227072527-My-Saved-Jobs-in-Handshake). This prototype adds a way to plan the work.

## 2. The design choice

Keep Saved jobs as the starting point. Pick a time budget, then show the earliest deadline first among applications that fit. Each estimate comes from visible tasks so students can judge whether it's realistic. A partly finished application can fit a break even when a new one wouldn't.

Try **15 min**. Five jobs narrow to two. Open Orbit Grove and check off the short answers. The remaining estimate drops from 15 minutes to 5. Check the review task and choose **Apply in demo**. Confirm to see the job under Applied. Use **Reset demo** to start over.

A useful test with students would be to give them the same five jobs with and without the filter and measure time to pick a feasible application. Also check how often students exceed the estimate before relying on these defaults.

## 3. How it works

Open `index.html` directly in a modern browser or serve this directory with any static host. No installation, API keys or build step required. HTML, CSS and JavaScript handle the layout, filtering and checklist. Local storage keeps progress in the same browser when available.

All employers, roles, pay, people, requirements and deadlines are fictional. Deadlines are fixed relative examples. Minutes are hand-set estimates summed over unchecked tasks. No documents are uploaded and no application reaches an employer. Sidebar items show surrounding navigation only. This is an independent prototype.

## 4. AI assistance

OpenAI Codex proposed the time-budget idea from the project brief, used Handshake's public help page and student navigation for context, created the fictional examples, wrote the interface and documentation, and ran browser checks. The design rationale is a hypothesis. No interviews or measured time savings are claimed.

