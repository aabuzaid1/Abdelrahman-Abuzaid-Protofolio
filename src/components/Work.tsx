'use client';

import { useCallback, useRef, useState, type ReactNode } from 'react';
import Image from 'next/image';
import { AnimatePresence, motion, useScroll, useTransform, type MotionValue } from 'framer-motion';
import { useLanguage } from '@/context/LanguageContext';
import { getText, projects, uiText, type Language, type ProjectCaseStudy } from '@/lib/content';
import { engineering, workIntro, workStories } from '@/lib/story';
import Sheet from './Sheet';
import StudioWall, { STUDIO_TILES } from './StudioWall';
import { EASE, MaskWords } from './motion/primitives';
import { Cloud, CutButton, CutLink, Paper, Ripped, Stamp, inkOn, type Stock, type Tear } from './paper/Paper';

const ORDER = ['fed3', 'mutatawi', 'engineering', 'nashm', 'ominidesk-agents'] as const;

// The stock and angle of each sheet in the pile
const PILE: { stock: Stock; tear: Tear; turn: number }[] = [
  { stock: 'ivory', tear: 'sheet-a', turn: -0.7 },
  { stock: 'gold', tear: 'sheet-b', turn: 0.8 },
  { stock: 'ivory', tear: 'sheet-b', turn: -0.5 },
  { stock: 'gold', tear: 'sheet-a', turn: 0.6 },
  { stock: 'ivory', tear: 'sheet-a', turn: -0.6 },
];

type Open = ProjectCaseStudy | 'engineering' | null;

/**
 * Motion: torn sheets stack. Each project is laid over the one before it at its own
 * angle, and the older sheet settles back and dims, like prints piling up on a desk.
 */
export default function Work() {
  const { language } = useLanguage();
  const list = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState<Open>(null);
  const close = useCallback(() => setOpen(null), []);
  const { scrollYProgress } = useScroll({ target: list, offset: ['start start', 'end end'] });

  const featured = ORDER.map((id) => (id === 'engineering' ? 'engineering' : projects.find((p) => p.id === id))).filter(Boolean) as (ProjectCaseStudy | 'engineering')[];
  const labs = projects.filter((p) => p.compactLab);

  return (
    <section id="work" className="ripped on-velvet z-10 pt-28 md:pt-40">
      <Ripped stock="velvet" />
      <div className="wrap grid gap-6 md:grid-cols-12">
        <MaskWords as="h2" key={language} text={getText(workIntro.title, language)} className="display text-[clamp(2.6rem,6vw,6rem)] text-ivory md:col-span-8" />
        <p className="max-w-[40ch] self-end text-ink-2 md:col-span-4">{getText(workIntro.body, language)}</p>
      </div>

      <div ref={list} className="mt-16 md:mt-20">
        {featured.map((p, i) =>
          p === 'engineering' ? (
            <Card
              key="engineering"
              i={i}
              n={featured.length}
              progress={scrollYProgress}
              id="engineering"
              status={getText(engineering.status, language)}
              title={getText(engineering.title, language)}
              rows={[
                [getText(engineeringLabels.problem, language), getText(engineering.problem, language)],
                [getText(engineeringLabels.built, language), getText(engineering.built, language)],
                [getText(engineeringLabels.result, language), getText(engineering.result, language)],
              ]}
              openLabel={getText(engineering.open, language)}
              media={<StudioWall language={language} />}
              onOpen={() => setOpen('engineering')}
            />
          ) : (
            <Card
              key={p.id}
              i={i}
              n={featured.length}
              progress={scrollYProgress}
              id={p.id}
              status={getText(p.status, language)}
              title={getText(p.title, language).split(' — ')[0]}
              rows={
                workStories[p.id]
                  ? (['problem', 'built', 'result'] as const).map((k) => [getText(workIntro.labels[k], language), getText(workStories[p.id][k], language)] as [string, string])
                  : []
              }
              openLabel={getText(workIntro.labels.open, language)}
              media={<Media project={p} language={language} />}
              onOpen={() => setOpen(p)}
            />
          ),
        )}
      </div>

      <Labs labs={labs} language={language} onOpen={(p) => setOpen(p)} />

      <Sheet open={!!open} onClose={close} labelledBy="project-title">
        {open === 'engineering' ? <EngineeringStory language={language} /> : open && <ProjectStory project={open} language={language} />}
      </Sheet>
    </section>
  );
}

const engineeringLabels = {
  problem: { en: 'What it makes', ar: 'ماذا يصنع' },
  built: { en: 'How it runs', ar: 'كيف يعمل' },
  result: { en: 'What you get', ar: 'ما تستلمه' },
};

function Card({
  i,
  n,
  progress,
  id,
  status,
  title,
  rows,
  openLabel,
  media,
  onOpen,
}: {
  i: number;
  n: number;
  progress: MotionValue<number>;
  id: string;
  status: string;
  title: string;
  rows: [string, string][];
  openLabel: string;
  media: ReactNode;
  onOpen: () => void;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress: enter } = useScroll({ target: ref, offset: ['start end', 'start start'] });
  const { stock, tear, turn } = PILE[i % PILE.length];
  // The sheet comes in turned and lies down; the print on it settles a moment later
  const rotate = useTransform(enter, [0, 1], [turn * 9, turn]);
  const mediaTurn = useTransform(enter, [0.3, 1], [turn < 0 ? 9 : -9, turn < 0 ? 1.4 : -1.4]);
  const mediaScale = useTransform(enter, [0.3, 1], [1.14, 1]);
  const target = 1 - (n - i) * 0.035;
  const scale = useTransform(progress, [i / n, 1], [1, target]);
  const shade = useTransform(progress, [i / n, Math.min(1, (i + 1) / n)], [0, i === n - 1 ? 0 : 0.55]);

  return (
    <div ref={ref} className="wrap sticky top-0 flex h-[100svh] items-center">
      <motion.article
        style={{ scale, rotate, top: `calc(${i * 14}px)` }}
        className={`paper relative h-[min(84svh,720px)] w-full origin-top will-change-transform md:h-[min(82svh,760px)] md:w-[calc(100%-3.5rem)] ${inkOn(stock)}`}
      >
        <span aria-hidden="true" className={`paper-bg tear-${tear} lift-2`}>
          <i />
          <i className={`stock-${stock}`} />
        </span>
        <div className="flex h-full flex-col md:grid md:grid-cols-12">
          <div data-card-text className="flex flex-col p-5 sm:p-9 md:col-span-5 md:p-10">
            <div className="flex items-start justify-between gap-4 text-[13px] text-ink-3">
              <Stamp stock={stock === 'gold' ? 'velvet' : 'gold'} className="h-[62px] w-[52px] -rotate-6">
                <span className="display tnum text-[26px] leading-none text-gold">{i + 1}</span>
              </Stamp>
              <span className="text-end">{status}</span>
            </div>
            <h3 id={`card-${id}`} className="display mt-3 text-[clamp(1.8rem,3.2vw,3.2rem)] text-ivory md:mt-5">
              {title}
            </h3>

            {rows.length > 0 && (
              <dl className="mt-4 space-y-4 md:mt-auto">
                {rows.map(([dt, dd], k) => (
                  <div key={k} className={`border-t border-rule pt-3 md:pt-3.5 ${k > 0 ? 'hidden md:block' : ''} ${k === 2 ? 'md:[@media(max-height:720px)]:hidden' : ''}`}>
                    <dt className="text-[13px] text-gold">{dt}</dt>
                    <dd className="mt-1 text-[15px] leading-[1.55] text-ink-2">{dd}</dd>
                  </div>
                ))}
              </dl>
            )}

            <CutButton small stock="velvet" onClick={onOpen} className="mt-4 self-start md:mt-7" aria-describedby={`card-${id}`}>
              {openLabel}
            </CutButton>
          </div>

          <button
            onClick={onOpen}
            data-cursor={openLabel}
            className="relative m-4 mt-0 min-h-[200px] flex-1 md:col-span-7 md:m-7 md:ms-0 md:min-h-0"
            aria-label={`${openLabel}: ${title}`}
          >
            <motion.div style={{ scale: mediaScale, rotate: mediaTurn }} className="absolute inset-0">
              <Paper stock="velvet" tear="card-a" lift={2} className="h-full w-full p-2">
                <span className="absolute inset-2 block overflow-hidden">{media}</span>
              </Paper>
            </motion.div>
          </button>
        </div>
        <motion.div aria-hidden="true" className={`torn tear-${tear} pointer-events-none absolute -inset-[5px] bg-[#261419]`} style={{ opacity: shade }} />
      </motion.article>
    </div>
  );
}

function Media({ project, language }: { project: ProjectCaseStudy; language: Language }) {
  if (project.id === 'ominidesk-agents') return <DeskMock language={language} />;

  const img = project.images[0];
  if (!img) return null;
  const host = project.liveUrl ? new URL(project.liveUrl).host.replace(/^www\./, '') : '';
  return (
    <div className="absolute inset-0 flex items-center justify-center overflow-hidden p-[5%]">
      <Cloud id={`media-${project.id}`} className="absolute -end-[8%] -top-[6%] w-[44%]" />
      <div className="relative w-full border-[6px] border-fibre bg-fibre shadow-[0_18px_24px_rgba(15,5,8,0.5)]">
        <div className="flex h-8 items-center gap-3 px-3" dir="ltr">
          <span className="flex gap-1.5" aria-hidden="true">
            <span className="h-2 w-2 rounded-full bg-ink/30" />
            <span className="h-2 w-2 rounded-full bg-ink/30" />
            <span className="h-2 w-2 rounded-full bg-ink/30" />
          </span>
          {host && <span className="mx-auto px-4 py-0.5 text-[12px] font-medium text-ink">{host}</span>}
        </div>
        <div className="relative aspect-[16/10]">
          <Image src={img.src} alt={getText(img.caption, language)} fill sizes="(max-width: 768px) 100vw, 55vw" className="object-cover object-top" />
        </div>
      </div>
    </div>
  );
}

/** A drawn-in-code picture of the support queue, since there is no screenshot. */
function DeskMock({ language }: { language: Language }) {
  const ar = language === 'ar';
  const rows = ar
    ? [
        ['أم خالد', 'هل التوصيل متاح لعبدون اليوم؟', 'رد مقترح جاهز'],
        ['محمد', 'بدي أغيّر موعد الحجز لبكرا', 'تم التحويل للحجوزات'],
        ['Sara', 'What time do you close on Friday?', 'رد مقترح جاهز'],
        ['ليان', 'الطلب وصل ناقص قطعة', 'تم فتح تذكرة'],
      ]
    : [
        ['Um Khaled', 'Do you deliver to Abdoun today?', 'Draft reply ready'],
        ['Mohammad', 'I need to move my booking to tomorrow', 'Routed to bookings'],
        ['Sara', 'What time do you close on Friday?', 'Draft reply ready'],
        ['Layan', 'My order arrived missing one item', 'Ticket opened'],
      ];
  return (
    <div className="absolute inset-0 flex items-center justify-center p-[6%]">
      <Paper tear="card-b" lift={2} className="w-full max-w-[560px] -rotate-1 text-start">
        <div className="flex items-center justify-between border-b border-rule px-5 py-3 text-[13px] text-ink-3">
          <span>{ar ? 'طابور واتساب' : 'WhatsApp queue'}</span>
          <span className="tnum">4</span>
        </div>
        {rows.map(([who, msg, state], i) => (
          <div key={i} className="grid grid-cols-[2.25rem_1fr] gap-3 border-b border-rule px-5 py-4 last:border-0">
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-leaf text-[13px] font-semibold text-ink">{who.slice(0, 1)}</span>
            <div className="min-w-0">
              <div className="flex justify-between gap-3 text-[14px]">
                <span className="text-ivory">{who}</span>
                <span className={i % 2 ? 'text-ink-3' : 'text-gold'}>{state}</span>
              </div>
              <p className="truncate text-[14px] text-ink-2">{msg}</p>
            </div>
          </div>
        ))}
      </Paper>
    </div>
  );
}

function Labs({ labs, language, onOpen }: { labs: ProjectCaseStudy[]; language: Language; onOpen: (p: ProjectCaseStudy) => void }) {
  return (
    <div className="wrap pt-24 pb-32 md:pt-36 md:pb-44">
      <h3 className="text-[15px] text-ink-3">{getText(workIntro.labTitle, language)}</h3>
      <ul className="mt-6 border-b border-rule">
        {labs.map((p) => (
          <li key={p.id} className="border-t border-rule">
            <button onClick={() => onOpen(p)} className="group grid w-full gap-2 py-7 text-start md:grid-cols-12 md:items-baseline md:gap-6">
              <span className="display text-[clamp(1.6rem,2.6vw,2.4rem)] text-ivory transition-transform duration-700 ease-[cubic-bezier(.16,1,.3,1)] group-hover:translate-x-3 rtl:group-hover:-translate-x-3 md:col-span-5">
                {getText(p.title, language).split(' — ')[0]}
              </span>
              <span className="text-ink-2 md:col-span-5">{getText(p.subtitle, language)}</span>
              <span className="text-[13px] text-ink-3 md:col-span-2 md:text-end">{getText(p.status, language)}</span>
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

function ProjectStory({ project, language }: { project: ProjectCaseStudy; language: Language }) {
  const [shot, setShot] = useState(0);
  const story = workStories[project.id];
  const blocks: [string, string][] = [
    [getText(uiText.modal.problem, language), getText(project.problem, language)],
    [getText(uiText.modal.architecture, language), getText(project.architecture, language)],
    [getText(uiText.modal.ownership, language), getText(project.ownership, language)],
  ];

  return (
    <article>
      <p className="text-[14px] text-ink-3">{getText(project.status, language)}</p>
      <h2 id="project-title" className="display mt-3 max-w-[20ch] text-[clamp(2.2rem,5vw,4.4rem)] text-ivory">
        {getText(project.title, language)}
      </h2>
      <p className="mt-5 max-w-[60ch] text-[1.125rem] leading-relaxed text-ink-2">{getText(project.summary, language)}</p>

      {project.images.length > 0 && (
        <div className="mt-10">
          <div className="relative aspect-[16/9] overflow-hidden border-[6px] border-fibre bg-velvet shadow-[0_10px_16px_rgba(15,5,8,0.3)]">
            <AnimatePresence mode="wait">
              <motion.div
                key={shot}
                className="absolute inset-0"
                initial={{ opacity: 0, scale: 1.04 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.6, ease: EASE }}
              >
                <Image
                  src={project.images[shot].src}
                  alt={getText(project.images[shot].caption, language)}
                  fill
                  sizes="(max-width: 1180px) 100vw, 1080px"
                  className={project.images[shot].src.includes('mobile') ? 'object-contain' : 'object-cover object-top'}
                />
              </motion.div>
            </AnimatePresence>
          </div>
          <div className="mt-4 flex flex-wrap items-center justify-between gap-4">
            <p className="text-[14px] text-ink-2">{getText(project.images[shot].caption, language)}</p>
            {project.images.length > 1 && (
              <div className="flex gap-2">
                {project.images.map((img, i) => (
                  <button
                    key={img.src}
                    onClick={() => setShot(i)}
                    aria-label={getText(img.caption, language)}
                    aria-pressed={i === shot}
                    className={`relative h-12 w-16 overflow-hidden transition-opacity ${i === shot ? 'opacity-100 ring-2 ring-ink' : 'opacity-45 hover:opacity-80'}`}
                  >
                    <Image src={img.src} alt="" fill sizes="64px" className="object-cover" />
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
      )}

      {story?.chapters && <Chapters chapters={story.chapters} language={language} />}

      <div className="mt-14 grid gap-10 md:grid-cols-3">
        {blocks.map(([h, b]) => (
          <section key={h}>
            <h3 className="text-[13px] text-gold">{h}</h3>
            <p className="mt-3 leading-relaxed text-ink-2">{b}</p>
          </section>
        ))}
      </div>

      <section className="mt-14 border-t border-rule pt-8">
        <h3 className="text-[13px] text-gold">{getText(uiText.modal.outcomes, language)}</h3>
        <ul className="mt-4 space-y-3">
          {(story ? [story.result, ...project.outcomes] : project.outcomes).map((o, i) => (
            <li key={i} className="flex gap-4 text-ivory/90">
              <span className="mt-[0.7em] h-px w-5 shrink-0 bg-gold" aria-hidden="true" />
              <span>{getText(o, language)}</span>
            </li>
          ))}
        </ul>
      </section>

      <div className="mt-12 flex flex-wrap items-center justify-between gap-6 border-t border-rule pt-8">
        <p className="flex flex-wrap gap-x-5 gap-y-1 text-[14px] text-ink-3" dir="ltr">
          {project.tech.map((t) => (
            <span key={t}>{t}</span>
          ))}
        </p>
        <div className="flex gap-3">
          {project.liveUrl && (
            <CutLink small href={project.liveUrl} target="_blank" rel="noopener noreferrer">
              {getText(uiText.cta.liveSite, language)}
            </CutLink>
          )}
          {project.repoUrl && (
            <CutLink small href={project.repoUrl} target="_blank" rel="noopener noreferrer" stock="velvet">
              {getText(uiText.cta.sourceRepo, language)}
            </CutLink>
          )}
        </div>
      </div>
    </article>
  );
}

function Chapters({ chapters, language }: { chapters: NonNullable<(typeof workStories)[string]['chapters']>; language: Language }) {
  return (
    <section className="mt-16">
      <h3 className="display text-[clamp(1.6rem,3vw,2.4rem)] text-ivory">{getText(workIntro.labels.story, language)}</h3>
      <ol className="relative mt-8 border-s border-gold/25 ps-6 md:ps-10">
        {chapters.map((c, i) => (
          <motion.li
            key={i}
            className="relative pb-10 last:pb-0"
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.7, ease: EASE }}
          >
            <span aria-hidden="true" className="absolute -start-[calc(1.5rem+4.5px)] top-[7px] h-2 w-2 rounded-full bg-leaf ring-1 ring-ink md:-start-[calc(2.5rem+4.5px)]" />
            <p className="text-[13px] text-gold">{getText(c.when, language)}</p>
            <h4 className="mt-1 text-[1.2rem] font-medium text-ivory">{getText(c.title, language)}</h4>
            <p className="mt-2 max-w-[66ch] leading-relaxed text-ink-2">{getText(c.body, language)}</p>
          </motion.li>
        ))}
      </ol>
    </section>
  );
}

function EngineeringStory({ language }: { language: Language }) {
  return (
    <article>
      <p className="text-[14px] text-ink-3">{getText(engineering.status, language)}</p>
      <h2 id="project-title" className="display mt-3 max-w-[18ch] text-[clamp(2.2rem,5vw,4.4rem)] text-ivory">
        {getText(engineering.title, language)}
      </h2>
      <p className="mt-5 max-w-[62ch] text-[1.125rem] leading-relaxed text-ink-2">{getText(engineering.intro, language)}</p>

      <section className="mt-14">
        <h3 className="display text-[clamp(1.6rem,3vw,2.4rem)] text-ivory">{getText(engineering.makesTitle, language)}</h3>
        <div className="mt-8 columns-2 gap-3 md:columns-3">
          {STUDIO_TILES.flat().map((tile, i) => (
            <motion.figure
              key={tile.src}
              className="mb-3 break-inside-avoid overflow-hidden bg-fibre p-1.5 shadow-[0_6px_9px_rgba(15,5,8,0.3)]"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.7, ease: EASE, delay: (i % 3) * 0.08 }}
            >
              <div className="relative w-full" style={{ aspectRatio: tile.ratio }}>
                <Image src={tile.src} alt={tile.kind[language]} fill sizes="(max-width: 768px) 50vw, 340px" className="object-cover object-top" />
              </div>
              <figcaption className="px-3 py-2 text-[13px] text-ink-2">{tile.kind[language]}</figcaption>
            </motion.figure>
          ))}
        </div>
      </section>

      <section className="mt-14">
        <h3 className="display text-[clamp(1.6rem,3vw,2.4rem)] text-ivory">{getText(engineering.skillsTitle, language)}</h3>
        <p className="mt-3 max-w-[62ch] text-ink-2">{getText(engineering.skillsBody, language)}</p>
        <div className="mt-8 grid gap-x-10 gap-y-6 md:grid-cols-2">
          {engineering.skillGroups.map((g) => (
            <div key={g.name.en} className="border-t border-rule pt-4">
              <p className="text-[14px] text-gold">{getText(g.name, language)}</p>
              <p className="mt-2 flex flex-wrap gap-2" dir="ltr">
                {g.items.map((it) => (
                  <span key={it} className="border border-rule bg-fibre/60 px-3 py-1 text-[13px] text-ink-2">{it}</span>
                ))}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section className="mt-14">
        <h3 className="display text-[clamp(1.6rem,3vw,2.4rem)] text-ivory">{getText(engineering.phasesTitle, language)}</h3>
        <ol className="mt-8 grid gap-x-10 border-t border-rule md:grid-cols-2">
          {engineering.phases.map((ph, i) => (
            <motion.li
              key={ph.name}
              className="grid grid-cols-[2.25rem_7rem_minmax(0,1fr)] items-baseline gap-3 border-b border-rule py-4"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true, amount: 0.6 }}
              transition={{ duration: 0.5, delay: (i % 2) * 0.08 }}
            >
              <span className="tnum text-[13px] text-ink-3">{i + 1}</span>
              <span className="font-medium text-ivory" dir="ltr">{ph.name}</span>
              <span className="text-[15px] text-ink-2">{getText(ph.gate, language)}</span>
            </motion.li>
          ))}
        </ol>
      </section>

      <div className="mt-16 grid gap-12 md:grid-cols-2">
        <section>
          <h3 className="text-[13px] text-gold">{getText(engineering.rulesTitle, language)}</h3>
          <ul className="mt-4 space-y-4">
            {engineering.rules.map((r, i) => (
              <li key={i} className="flex gap-4 text-ivory/90">
                <span className="mt-[0.7em] h-px w-5 shrink-0 bg-gold" aria-hidden="true" />
                <span>{getText(r, language)}</span>
              </li>
            ))}
          </ul>
        </section>
        <section>
          <h3 className="text-[13px] text-gold">{getText(engineering.treeTitle, language)}</h3>
          <ul className="mt-4 divide-y divide-rule bg-fibre shadow-[0_6px_9px_rgba(15,5,8,0.25)]">
            {engineering.tree.map(([file, what]) => (
              <li key={file} className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-0.5 px-4 py-2.5">
                <span className="font-mono text-[13px] text-ivory" dir="ltr">{file}</span>
                <span className="text-[14px] text-ink-3">{getText(what, language)}</span>
              </li>
            ))}
          </ul>
        </section>
      </div>

      <section className="mt-16 border-t border-rule pt-8">
        <h3 className="text-[13px] text-gold">{getText(engineering.studioTitle, language)}</h3>
        <p className="mt-3 max-w-[66ch] leading-relaxed text-ink-2">{getText(engineering.studio, language)}</p>
        <div className="mt-8 flex gap-4 overflow-hidden">
          {['/motion/binary-search-cover.png', '/motion/it-after-ai-cover.png', '/motion/abuzaid-reel1-cover.png', '/motion/fed3-reel3-cover.png'].map((src) => (
            <div key={src} className="relative aspect-[9/16] w-[24%] max-w-[180px] shrink-0 overflow-hidden border-4 border-fibre shadow-[0_6px_9px_rgba(15,5,8,0.3)]">
              <Image src={src} alt="" fill sizes="180px" className="object-cover" />
            </div>
          ))}
        </div>
      </section>
    </article>
  );
}
