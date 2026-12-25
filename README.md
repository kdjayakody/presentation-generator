# Presentation Generator (GenPrez)

An AI-powered presentation generator. Enter a topic, Gemini writes the slides, and you can edit them and export the result as a PowerPoint (`.pptx`) file.

## Features

- Enter a topic, or pick one of the suggested topics, to generate a presentation.
- Gemini (`gemini-2.5-flash`) generates 5 to 7 slides. Each slide has a title, 3–5 bullet points, speaker notes and an image keyword.
- Slide editor with a sidebar listing all slides and a preview of the current slide.
- Edit a slide's title, bullet points and speaker notes in the preview.
- Each slide shows a placeholder image from Picsum, chosen by the slide's image keyword.
- **Export PPTX** builds a 16:9 PowerPoint file with [PptxGenJS](https://gitbrent.github.io/PptxGenJS/), including bullet points, the placeholder image and speaker notes, and downloads it.
- **Start Over** returns to the topic input screen.

## Tech stack

- React 19 + TypeScript
- Vite 6
- [`@google/genai`](https://www.npmjs.com/package/@google/genai) (Google Gemini API)
- [`pptxgenjs`](https://www.npmjs.com/package/pptxgenjs)
- [`lucide-react`](https://lucide.dev/) icons
- Tailwind CSS (CDN)

## Getting started

**Prerequisites:** Node.js

1. Install dependencies:

   ```bash
   npm install
   ```

2. Create a `.env.local` file in the project root and set your Gemini API key:

   ```bash
   GEMINI_API_KEY=your_gemini_api_key
   ```

   `vite.config.ts` exposes `GEMINI_API_KEY` to the app as `process.env.API_KEY`.

3. Start the development server (runs on port 3000):

   ```bash
   npm run dev
   ```

Other scripts:

```bash
npm run build    # production build
npm run preview  # preview the production build
```

> This project was generated with Google AI Studio. The original AI Studio project link from the previous README: https://ai.studio/apps/drive/1NU176p3BdoKZNBN5gjPNvHqK0JReF2Ew

## Project structure

```
App.tsx                          App states: topic input, generating, editor, error
components/SlidePreview.tsx      Slide preview and inline editing
components/LoadingScreen.tsx     Loading screen while slides are generated
services/geminiService.ts        Asks Gemini for the slide content (JSON)
services/pptService.ts           Builds and downloads the .pptx file
types.ts                         Slide and app state types
```

## License

This project is licensed under the [MIT License](LICENSE).
