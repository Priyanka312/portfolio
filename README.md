# Priyanka Silveri · Portfolio + PriBot

A one-page portfolio with **PriBot**, an AI assistant that chats with visitors and takes live calls in Priyanka's own voice.

**Stack:** Next.js 16 · React 19 · Groq (free) · Vercel (free Hobby plan)

## PriBot
The gold button in the corner opens PriBot, Priyanka's AI assistant (same as the standalone `pribot` project):
- **Type** a question: answers stream in, written as Priyanka, from `knowledge/PriBot-knowledge-base.md` only (Groq, free).
- **Call**: talk live with her ElevenLabs voice agent, in her own cloned voice. The conversation shows in the chat.
- Phones get a full-screen chat. The PriBot project card's "Try it" opens it too.

## Update the content
Everything on the page is in **`lib/profile.js`**. What PriBot knows is in **`knowledge/PriBot-knowledge-base.md`** (and the same text in `lib/knowledge.js`). Edit and push.

## Images
See `public/images/README.md` for the file names. Add your resume as `public/resume.pdf`.

## Deploy
1. Import this repo in Vercel (framework: Next.js).
2. Settings > Environment Variables: `GROQ_API_KEY`, `ELEVENLABS_API_KEY`, `ELEVENLABS_AGENT_ID` (same values as the pribot project).
3. Deploy. Every push to `main` redeploys.

Local: `npm install && npm run dev`
