# Life & Shift long-form scripts (batch 2)

Eight ready-to-record scripts, written in Carolina's voice and structure (hook, "stay with me until the end", numbered sections, a tip from me, mistakes to avoid, honest note, newsletter, channel line, question). No placeholders. Facts were checked in December 2026.

Every `[SCREEN: ...]` cue points to a 1920x1080 MP4 in `screens/<video folder>/`. Drop each one in as a full-screen cutaway at that line. Each clip animates in, then holds on the finished frame, so you can stretch the last frame to fit your voiceover.

| # | Video | Screens folder | Clips |
|---|---|---|---|
| 01 | AI training platforms tier list | `screens/01-ai-training-platforms` | 11 |
| 02 | How to pass an AI interview | `screens/02-ai-interview` | 10 |
| 03 | Are AI certificates worth it? | `screens/03-ai-certificates` | 8 |
| 04 | AI agents explained (no code) | `screens/04-ai-agents` | 10 |
| 05 | Claude for complete beginners | `screens/05-claude-beginners` | 11 |
| 06 | NotebookLM (now Gemini Notebook) | `screens/06-gemini-notebook` | 11 |
| 07 | AI jobs for nurses, pharmacists and health professionals | `screens/07-health-professionals` | 8 |
| 08 | AI governance and safety roles | `screens/08-ai-governance` | 9 |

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
