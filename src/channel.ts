import { ASK_META, breakingDeskAnswerComment, breakingDeskForDay, breakingDeskVoiceLines } from "@winplaybox/style-kinetic-explainer";
import { SLOTS, START_DATE } from "./schedule";

export const CHANNEL = {
  id: "breaking-desk",
  name: "Breaking Desk",
  composition: "BreakingDesk",
  startDate: START_DATE,
  slots: SLOTS,
  narrated: true,
  autoPublish: false,
  answerInNextFrom: 1,
} as const;

export interface PostMeta { title: string; description: string; tags: string[]; caption: string; language: string; categoryId: string; madeForKids?: boolean }

export const resolve = breakingDeskForDay;
export const voice = (n: number) => breakingDeskVoiceLines(resolve(n));
export const answer = (n: number) => breakingDeskAnswerComment(resolve(n));

export function meta(n: number): PostMeta {
  const d = resolve(n);
  return {
    title: `Breaking Desk: ${d.story.headline} 👀 #${n} #shorts`,
    description: `${d.story.subhead}\n${ASK_META.description}\n\nSubscribe @BreakingDeskNews\n#news #breaking #shorts`,
    tags: ["news", "breaking", "shorts", "updates"],
    caption: `#${n} — ${d.story.subhead}\n${ASK_META.caption}\n#news #reels`,
    language: "hi",
    categoryId: "25"
  };
}
