# PacketPath — CCNA Study Room

A beginner-first, offline-friendly CCNA 200-301 v2.0 learning website and matching Markdown course.

## What is included

- **42 lessons**, from networking fundamentals through the complete v2.0 exam blueprint and an integrated practical capstone.
- **42 Markdown lesson files**. The website renders the same lesson files that are supplied in `notes/lessons/`. A combined `notes/CCNA_Full_Course.md` is also included for one-file study.
- **13 original SVG diagrams**. The website loads them locally and the Markdown files reference the matching offline copies.
- Cisco IOS command examples, worked examples, guided labs, troubleshooting prompts, knowledge checks, Python companion notes, video recommendations and YouTube teaching scripts.
- A local progress tracker stored in the browser; no account, server or API key is required.
- Search, phase navigation, lesson completion, and per-lesson Markdown downloads.

## Run the website

Requirements: Node.js 20.19+ or 22.12+ and npm.

```bash
npm install
npm run dev
```

Open the local address printed by Vite. To create a production build:

```bash
npm run build
npm run preview
```

The site has no runtime API calls and uses local diagrams and lesson files. After dependencies are installed and the app is built, it can be used without an internet connection. An initial `npm install` normally needs internet access unless the packages are already cached.

## Project structure

```text
src/
  App.tsx                  React application
  content/lessons/         Canonical Markdown lesson source
  data/                    Course metadata and domain map
  styles.css               Dark, chat-inspired reading layout
public/
  diagrams/                Original SVG diagrams
  notes/                   Downloadable lesson Markdown files
  sw.js                    Offline cache worker
notes/
  lessons/                 Offline Markdown copies
  diagrams/                Diagram assets for local Markdown viewing
  COURSE_PROGRESS.md       Competency tracker
  EXAM_BLUEPRINT_MAP.md    Official objective-to-lesson map
  CCNA_Full_Course.md      All 42 lessons in one Markdown file
```

## How to study

Use the same rhythm that appears in the earlier lessons:

1. Understand the concept.
2. Visualise the behaviour.
3. Read and interpret the Cisco CLI.
4. Complete the hands-on lab.
5. Troubleshoot a deliberate or described fault.
6. Complete the knowledge check.

Then use the Python connection and video as supplementary reinforcement, and read the teaching script aloud to explain the idea in your own words.

**One Deep, Others Functional:** spend extra deliberate practice on subnetting, switching, routing and troubleshooting. For supporting topics, aim first for reliable recognition, explanation and verification; deepen them through cumulative labs.

## Exam-version note

This course is mapped to Cisco's **200-301 CCNA v2.0** exam topics. Cisco currently lists **3 February 2027** as the first test date for v2.0 and **2 February 2027** as the last test date for v1.1. Always confirm the version shown when booking your exam.

Official resources:

- [Cisco CCNA certification page](https://www.cisco.com/site/us/en/learn/training-certifications/certifications/enterprise/ccna/index.html)
- [Cisco 200-301 CCNA v2.0 exam topics PDF](https://learningcontent.cisco.com/documents/marketing/exam-topics/200-301_CCNA_v2.0_Exam_Topics_PDF.pdf)
- [Jeremy's IT Lab — free CCNA course playlist](https://www.youtube.com/playlist?list=PLxbwE86jKRgMpuZuLBivzlM8s2Dk5lXBQ)
- [David Bombal — Python Programming for Network Engineers playlist](https://www.youtube.com/playlist?list=PLhfrWIlLOoKPn7T9FtvbOWX8GxgsFFNwn)

Some third-party CCNA playlists were made for earlier blueprint versions. Use them for concepts that overlap, but use the Cisco v2.0 objective map and these lessons as the source of truth for coverage.

## Safe lab boundary

Use Packet Tracer, an isolated virtual lab, or equipment explicitly assigned for training. At an internship or workplace, begin with read-only observation. Do not scan, reconfigure, capture traffic from, or run automation against production or OT networks unless your supervisor has explicitly authorised the exact activity and scope. Never put workplace credentials, configuration backups, sensitive addressing, or customer/employee data into public repositories or unapproved AI tools.

## Notes

The lessons are original study material, not official Cisco courseware or a guarantee of exam questions. Product commands can vary by IOS/IOS XE release and platform. Verify syntax and feature support in the environment you are using.
