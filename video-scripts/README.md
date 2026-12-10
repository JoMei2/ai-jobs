# Life & Shift long-form scripts (batch 2)

Eight ready-to-record scripts in Carolina's voice, now built the Joshua Mayo way. Facts were checked in December 2026.

How each script is built:

1. Open on real proof, shown on screen (a dashboard, a job advert, the tool working).
2. Answer the obvious objection ("Now, before you go thinking...").
3. Lay out the steps up front ("broken down into a few easy-to-follow steps").
4. Go back to basics first, then build one step at a time, with the reason behind each step.
5. Check in as you go ("Does that make sense?", "pay very close attention, okay?").
6. Debunk one piece of common advice per video.
7. Recap the whole process at the end ("that right there is the entire process"), then "don't just stop at one".
8. Finish with the usual close: newsletter, channel line, question.

Carolina's own rules still win: no salesy product plugs, no em dashes, no buzzwords, and her own stories only.

There are two kinds of screen cue:

- `[SCREEN: ...]` is an animated graphic that's already rendered (see below).
- `[SCREEN REC: ...]` is a real screen recording to capture on your own computer. Each one says exactly what to click and what to blur.

Every `[SCREEN: ...]` cue points to a 1920x1080 MP4 in `screens/<video folder>/`. Drop each one in as a full-screen cutaway at that line. Each clip animates in, then holds on the finished frame, so you can stretch the last frame to fit your voiceover.

| # | Video | Spoken words | Screens folder | Clips |
|---|---|---|---|---|
| 01 | AI training platforms tier list | 2,131 | `screens/01-ai-training-platforms` | 11 |
| 02 | How to pass an AI interview | 1,652 | `screens/02-ai-interview` | 10 |
| 03 | Are AI certificates worth it? | 1,442 | `screens/03-ai-certificates` | 8 |
| 04 | AI agents explained (no code) | 1,438 | `screens/04-ai-agents` | 10 |
| 05 | Claude for complete beginners | 1,428 | `screens/05-claude-beginners` | 11 |
| 06 | NotebookLM (now Gemini Notebook) | 1,298 | `screens/06-gemini-notebook` | 11 |
| 07 | AI jobs for nurses, pharmacists and health professionals | 1,323 | `screens/07-health-professionals` | 8 |
| 08 | AI governance and safety roles | 1,389 | `screens/08-ai-governance` | 9 |

`screens/durations.json` lists the length of every clip.

## Changing a graphic

All on-screen text lives in `screens/src/clips.js`. Edit the text, then run from `screens/src`:

```
node render.js .. 01-ai-training-platforms/08-tier-list
```

The second argument filters which clips to re-render (leave it off to render everything). Needs Node, Playwright and ffmpeg.

## Sources for the facts on screen

- Outlier pay: Outlier generalist page and UK listings
- DataAnnotation pay and countries: dataannotation.tech and its company profile
- Handshake AI pay and eligibility: Handshake AI support pages and listings (Nov 2026)
- Mercor payment details: Carolina's own Mercor walkthrough
- HireVue transcript-only scoring: HireVue AI explainability statement
- Google AI Professional Certificate: Coursera launch post and course page
- Anthropic AI Fluency: anthropic.com/learn
- Microsoft AI-901 replacing AI-900: Microsoft Learn
- Claude Projects (five on free plan), instructions and styles: Claude help centre
- NotebookLM renamed Gemini Notebook (16 July 2026), 50 sources per notebook on free: Google blog and help pages
- Clinical safety officer registration: DCB0129 commentary and NHS CSO job adverts
- EU AI Act dates and May 2026 delay deal: Gibson Dunn, Hogan Lovells, DLA Piper summaries
