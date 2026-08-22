// FILE: components/ProjectSchematic.tsx
// ============================================
// Project Blueprint Cards
// Schematic/wireframe style with hover reveal
// ============================================

'use client';

import { useRef, memo } from 'react';
import { motion, useInView } from 'framer-motion';
import { ExternalLink, Github, Code2, Layers } from 'lucide-react';
import clsx from 'clsx';
import { useLanguage } from '@/context/LanguageContext';
import { projects, ui, getText } from '@/lib/content';

// Tech tag component styled as microchip
interface TechTagProps {
    name: string;
    index: number;
}

const TechTag = memo(function TechTag({ name, index }: TechTagProps) {
    return (
        <motion.span
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.5 + index * 0.1 }}
            className="inline-flex items-center gap-1 px-2 py-1 bg-carbon-lighter border border-border-color rounded text-xs font-mono text-neon-blue"
        >
            <span className="w-1 h-1 bg-neon-green rounded-full" />
            {name}
        </motion.span>
    );
});

// Project blueprint card
interface ProjectCardProps {
    project: typeof projects[0];
    index: number;
}

const ProjectCard = memo(function ProjectCard({ project, index }: ProjectCardProps) {
    const { language, isRTL } = useLanguage();
    const ref = useRef<HTMLDivElement>(null);
    const isInView = useInView(ref, { once: true, margin: '-50px' });

    return (
        <motion.article
            ref={ref}
            initial={{ opacity: 0, y: 40, rotateY: isRTL ? 5 : -5 }}
            animate={isInView ? { opacity: 1, y: 0, rotateY: 0 } : {}}
            transition={{ delay: index * 0.2, type: 'spring', stiffness: 50 }}
            className="group relative"
        >
            {/* Blueprint card */}
            <div className="relative bg-surface border border-border-color rounded-2xl overflow-hidden hover:border-neon-blue/30 transition-all duration-500">
                {/* Grid overlay for blueprint effect */}
                <div
                    className="absolute inset-0 opacity-20 group-hover:opacity-10 transition-opacity pointer-events-none"
                    style={{
                        backgroundImage: `
              linear-gradient(rgba(0,212,255,0.1) 1px, transparent 1px),
              linear-gradient(90deg, rgba(0,212,255,0.1) 1px, transparent 1px)
            `,
                        backgroundSize: '20px 20px'
                    }}
                />

                {/* Preview area */}
                <div className="relative h-48 md:h-56 overflow-hidden">
                    {project.image ? (
                        <>
                            {/* Project image */}
                            <img
                                src={project.image}
                                alt={getText(project.title, language)}
                                className="absolute inset-0 w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-110"
                            />
                            {/* Gradient overlay */}
                            <div className="absolute inset-0 bg-gradient-to-t from-carbon via-carbon/40 to-transparent opacity-60 group-hover:opacity-40 transition-opacity" />
                        </>
                    ) : (
                        <>
                            {/* High-Tech Terminal Schematic Mockup */}
                            <div className="absolute inset-4 bg-carbon/40 backdrop-blur-xs border border-border-color rounded-xl p-4 flex flex-col justify-between font-mono text-[10px] text-text-secondary overflow-hidden group-hover:border-neon-blue/30 transition-all duration-500">
                                {/* Top status bar */}
                                <div className="flex justify-between items-center border-b border-border-color pb-2">
                                    <div className="flex items-center gap-1.5">
                                        <span className="w-1.5 h-1.5 bg-neon-green rounded-full animate-pulse" />
                                        <span className="text-neon-blue text-[9px] font-semibold tracking-wider">SECURE_SYNC</span>
                                    </div>
                                    <span className="text-text-muted text-[8px]">REPO_LINKED</span>
                                </div>
                                
                                {/* Inner console logs */}
                                <div className="my-2 space-y-1 text-left flex-1 flex flex-col justify-center">
                                    <p className="text-text-muted font-normal text-[9px] leading-tight">
                                        <span className="text-neon-purple">&gt;</span> scope: <span className="text-neon-green font-semibold">reviewed</span>
                                    </p>
                                    <p className="text-text-muted font-normal text-[9px] leading-tight">
                                        <span className="text-neon-blue">&gt;</span> build: <span className="text-neon-blue font-semibold">ai_assisted</span>
                                    </p>
                                    <p className="text-text-muted font-normal text-[9px] leading-tight">
                                        <span className="text-neon-blue">&gt;</span> testing: <span className="text-signal-amber font-semibold">iterative</span>
                                    </p>
                                    <p className="text-text-muted font-normal text-[9px] leading-tight">
                                        <span className="text-text-muted">&gt;</span> source: <span className="text-neon-blue font-semibold">documented</span>
                                    </p>
                                </div>

                                {/* Bottom metrics */}
                                <div className="flex justify-between border-t border-border-color pt-2 text-[8px] text-text-muted">
                                    <span>STATUS: PORTFOLIO</span>
                                    <span>PROJECT: SELECTED</span>
                                </div>
                            </div>
                        </>
                    )}

                    {/* Gradient overlay on hover */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        whileHover={{ opacity: 1 }}
                        className={clsx(
                            'absolute inset-0 bg-gradient-to-br opacity-0 group-hover:opacity-100 transition-opacity duration-500',
                            project.gradient
                        )}
                        style={{ mixBlendMode: 'soft-light' }}
                    />

                    {/* Blueprint label */}
                    <div className="absolute top-4 right-4 font-mono text-xs text-text-muted bg-carbon/50 px-2 py-1 rounded backdrop-blur-sm">
                        PROJ.{String(index + 1).padStart(2, '0')}
                    </div>
                </div>

                {/* Content */}
                <div className="p-6">
                    {/* Title */}
                    <h3 className="text-xl font-bold mb-2 group-hover:text-neon-blue transition-colors">
                        {getText(project.title, language)}
                    </h3>

                    {/* Description */}
                    <p className="text-text-secondary text-sm mb-4 line-clamp-2">
                        {getText(project.description, language)}
                    </p>

                    {/* Tech tags */}
                    <div className="flex flex-wrap gap-2 mb-6">
                        {project.tech.map((tech, i) => (
                            <TechTag key={tech} name={tech} index={i} />
                        ))}
                    </div>

                    {/* Action buttons */}
                    <div className="flex gap-3">
                        {project.repoUrl && (
                            <a
                                href={project.repoUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="flex items-center gap-2 px-4 py-2 bg-surface hover:bg-surface-elevated border border-border-color hover:border-border-hover rounded-lg text-sm transition-all group/btn"
                            >
                                <Github className="w-4 h-4 group-hover/btn:text-neon-blue transition-colors" />
                                <span>{getText(ui.labels.viewRepo, language)}</span>
                            </a>
                        )}
                        {project.liveUrl && project.liveUrl !== '#' && (
                            <a
                                href={project.liveUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="flex items-center gap-2 px-4 py-2 bg-neon-blue/10 hover:bg-neon-blue/20 border border-neon-blue/30 hover:border-neon-blue/50 rounded-lg text-sm text-neon-blue transition-all group/btn"
                            >
                                <ExternalLink className="w-4 h-4" />
                                <span>{getText(ui.labels.liveDemo, language)}</span>
                            </a>
                        )}
                    </div>
                </div>

                {/* Corner accents */}
                <svg className="absolute top-0 left-0 w-6 h-6 text-text-muted/20 pointer-events-none" viewBox="0 0 24 24">
                    <path d="M0 0 L24 0 L0 24" fill="currentColor" />
                </svg>
                <svg className="absolute bottom-0 right-0 w-6 h-6 text-white/10 rotate-180 pointer-events-none" viewBox="0 0 24 24">
                    <path d="M0 0 L24 0 L0 24" fill="currentColor" />
                </svg>
            </div>
        </motion.article>
    );
});

function ProjectSchematic() {
    const { language } = useLanguage();
    const sectionRef = useRef<HTMLElement>(null);
    const isInView = useInView(sectionRef, { once: true });

    return (
        <section
            id="deployments"
            ref={sectionRef}
            className="relative py-20 md:py-32 px-6 md:px-12 lg:px-16"
        >
            {/* Section header */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                className="text-center mb-16"
            >
                <span className="font-mono text-neon-green text-sm mb-4 block">
                    {'<'} {language === 'ar' ? 'المشاريع' : 'Deployments'} {'/>'}
                </span>
                <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4">
                    {language === 'ar' ? 'مشاريع مختارة' : 'Selected projects'}
                </h2>
                <p className="text-text-secondary max-w-2xl mx-auto">
                    {language === 'ar'
                        ? 'مشاريع مختارة تم بناؤها أو تخصيصها عبر سير عمل بمساعدة الذكاء الاصطناعي'
                        : 'Selected projects built or customized through AI-assisted workflows'
                    }
                </p>
            </motion.div>

            {/* Schematic header */}
            <motion.div
                initial={{ opacity: 0 }}
                animate={isInView ? { opacity: 1 } : {}}
                transition={{ delay: 0.2 }}
                className="max-w-5xl mx-auto mb-8"
            >
                <div className="flex items-center gap-4 pb-4 border-b border-border-color">
                    <Code2 className="w-5 h-5 text-neon-blue" />
                    <span className="font-mono text-sm text-text-muted">
                        {language === 'ar' ? 'ملخص المشاريع' : 'PROJECT_SUMMARY'}
                    </span>
                    <div className="flex-1 h-px bg-gradient-to-r from-neon-blue/50 to-transparent" />
                    <span className="font-mono text-xs text-text-muted">
                        {projects.length} {language === 'ar' ? 'مشاريع' : 'projects'}
                    </span>
                </div>
            </motion.div>

            {/* Projects grid */}
            <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-8">
                {projects.map((project, index) => (
                    <ProjectCard key={project.id} project={project} index={index} />
                ))}
            </div>

            {/* Bottom decoration */}
            <motion.div
                initial={{ scaleX: 0 }}
                animate={isInView ? { scaleX: 1 } : {}}
                transition={{ delay: 0.8, duration: 0.8 }}
                className="max-w-5xl mx-auto mt-12"
            >
                <div className="h-px bg-gradient-to-r from-transparent via-neon-blue/30 to-transparent" />
            </motion.div>
        </section>
    );
}

export default ProjectSchematic;
