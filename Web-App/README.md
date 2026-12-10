# PacketPath — CCNA 200-301 v2.0 Study Room

PacketPath is a local React learning website for the CCNA 200-301 v2.0 course. Its lessons are written in the same conversational, practical sequence used in the study sessions: explain the idea from the beginning, use examples and visuals, practise with commands, complete a lab, test understanding, and connect the topic to safe workplace observations.

## Start the website

Requirements: Node.js 22.12 or newer.

```bash
npm install
npm run dev
```

Open the local URL printed by Vite.

To create and preview a production build:

```bash
npm run build
npm run preview
```

## Lesson content

The individual Markdown files in `notes/lessons/` are the offline study copies. Matching copies in `src/content/lessons/` are loaded directly by the website. The site provides downloads of the individual lessons and a course index (there is intentionally no single giant combined file).

The diagrams are original SVG files. The website uses `public/diagrams/`; the offline notes use the matching `notes/diagrams/` folder. Keep the `diagrams` folder beside the Markdown files when opening the course outside the website.

## Course features

- 42 lesson entries mapped across the CCNA 200-301 v2.0 exam domains.
- Conversational lesson reading view with diagrams, examples, tables and code panels.
- Searchable lesson navigation.
- Local completion tracking in the browser.
- Individual Markdown downloads and a course index.
- Offline caching after the first visit.
- Python networking connections, recommended videos and teaching scripts as supporting material.

## Editing lessons

Edit the corresponding Markdown file in `src/content/lessons/` and `notes/lessons/` together. Keep images in the matching diagrams folders and use relative Markdown paths such as `../diagrams/subnetting.svg` in individual lesson files. The files in `public/notes/lessons/` are the downloadable copies served by the website.

Workplace and OT practice must remain read-only unless the relevant supervisor has explicitly authorised a change. Use Packet Tracer or an isolated lab for configuration exercises.

## Merged course

This project combines the original 20-lesson chat course (detailed explanations, real commands, labs, answered knowledge checks, scripts) with PacketPath's 42-lesson structure. Lessons 01–03 are the full original lessons; lessons 04–42 combine PacketPath's blueprint summary with the detailed material, and every lesson has inline diagrams. The Python study pack lives in `notes/python-companion/`. A hands-on lab workbook (one Packet Tracer lab per lesson) lives in `notes/workbooks/`, and a 238-question practice bank plus two timed mock exams live in `notes/practice-exams/`.


## Jeremy’s IT Lab pairing

[Jeremy’s IT Lab alignment guide](JEREMYS_IT_LAB_ALIGNMENT.md) — cross-reference all 42 PacketPath lessons and workbooks to Jeremy’s course days and labs, including where the match is partial or missing.
