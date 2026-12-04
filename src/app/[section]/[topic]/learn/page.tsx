import Link from 'next/link';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { getTopic } from '@/lib/content';
import { StudiedToggle } from '@/components/StudiedToggle';
import { TopicLearnGuide } from '@/components/topic-pages/TopicLearnGuide';
import { cap } from '@/lib/seo';

export const dynamic = 'force-static';
export const dynamicParams = false;

export async function generateMetadata({ params }: { params: Promise<{ section: string; topic: string }> }): Promise<Metadata> {
  const { section, topic } = await params;
  const t = getTopic(section as never, topic);
  if (!t) return {};
  return {
    robots: { index: false, follow: true },
    title: { absolute: cap(`${t.title}: lessons and worked question types`, 60) },
    description: cap(`Learn ${t.title} subtopic by subtopic: detailed notes, every question type with formulas and logic, shortcut tricks and practice sets.`, 160),
  };
}

export default async function LearnIndexPage({ params }: { params: Promise<{ section: string; topic: string }> }) {
  const { section, topic } = await params;
  const t = getTopic(section as never, topic);
  if (!t) notFound();
  const base = `/${t.sectionId}/${t.id}/learn`;

  return (
    <div>
      <p className="muted text-sm mt-4">The learning path, in order. Each subtopic is its own page — concept first, then formulas, shortcut tricks, traps to avoid, and a mini-quiz to lock it in.</p>
      <div className="mt-4 space-y-2.5">
        {t.subtopics.map((s, i) => {
          const nF = s.formulas?.length ?? 0;
          const nT = s.tricks?.length ?? 0;
          const nQ = (t.practice ?? []).filter((q) => q.subtopic === s.id).length;
          return (
            <div key={s.id} className="card p-4 flex flex-wrap sm:flex-nowrap items-center gap-3">
              <div className="w-8 h-8 rounded-full shrink-0 font-extrabold text-sm flex items-center justify-center" style={{ background: 'var(--surface-2)', color: 'var(--ink-2)' }}>{i + 1}</div>
              <div className="flex-1 min-w-0 basis-[calc(100%-2.75rem)] sm:basis-auto">
                <Link href={`${base}/${s.id}/`} className="font-bold hover:underline">{s.title}</Link>
                <div className="text-xs faint mt-0.5 flex gap-2.5 flex-wrap">
                  {nF > 0 && <span>{nF} formulas</span>}
                  {nT > 0 && <span>⚡ {nT} tricks</span>}
                  {nQ > 0 && <span>{nQ}-Q quiz</span>}
                </div>
              </div>
              <div className="flex items-center gap-2 ml-11 sm:ml-0 shrink-0">
                <StudiedToggle storeKey={`${t.sectionId}/${t.id}/${s.id}`} />
                <Link href={`${base}/${s.id}/`} className="btn btn-brand text-xs shrink-0" style={{ padding: '.35rem .7rem' }}>Open</Link>
              </div>
            </div>
          );
        })}
      </div>
      <TopicLearnGuide topic={t} />
    </div>
  );
}
