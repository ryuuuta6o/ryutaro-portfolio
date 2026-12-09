"use client";

/* eslint-disable @next/next/no-img-element */
import { useCallback, useEffect, useRef, useState } from "react";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  ChevronDown,
  ExternalLink,
  Maximize2,
  Menu,
  MousePointer2,
  X,
} from "lucide-react";
import { MotionBackdrop } from "./MotionBackdrop";
import { useSiteMotion } from "./useSiteMotion";
import { careerInterests, copy, identity, projects, type Locale, type Project, type ProjectEvidence } from "@/data/recruit-portfolio";

import { casesIntro, featuredCases } from "@/data/agent-workflows";
import { career, industries, industryCopy, requestGuide, statusLabels } from "@/data/work-guide";
import { workProfiles } from "@/data/work-profiles";

const anchors = ["industries", "cases", "projects", "request", "about"] as const;

function RoleText({ locale }: { locale: Locale }) {
  if (locale === "en") return <>{identity.roles.en}</>;
  const segments = identity.roles.ja.split("・");
  return <>{segments.map((segment, index) => <span className="role-segment" key={segment}>{segment}{index < segments.length - 1 ? "・" : ""}</span>)}</>;
}

function ProjectCard({
  project,
  locale,
  index,
  onExpand,
}: {
  project: Project;
  locale: Locale;
  index: number;
  onExpand: (project: Project, trigger: HTMLButtonElement) => void;
}) {
  const t = copy[locale];
  return (
    <article className="project-card reveal" data-motion-index={index % 2}>
      <div className="project-media">
        {project.image ? <img src={project.image} alt={project.alt[locale]} loading="lazy" /> : <p style={{ padding: "3rem", textAlign: "center" }}>{project.badge[locale]}</p>}
        <button
          className="project-open-cover"
          type="button"
          aria-label={t.viewDetails + " : " + project.title[locale]}
          onClick={(event) => onExpand(project, event.currentTarget)}
        />
        <div className="project-media-actions">
          <button
            className="round-icon"
            type="button"
            aria-label={t.viewDetails + " : " + project.title[locale]}
            onClick={(event) => onExpand(project, event.currentTarget)}
          >
            <Maximize2 size={18} strokeWidth={1.8} />
          </button>
          {project.href && (
            <a
              className="round-icon"
              href={project.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={t.visit + " : " + project.title[locale]}
            >
              <ArrowUpRight size={18} strokeWidth={1.8} />
            </a>
          )}
        </div>
        <span className="project-image-badge">{project.badge[locale]}</span>
      </div>
      <div className="project-card-copy">
        <div className="project-label-row">
          <span className="project-category">{project.category[locale]}</span>
        </div>
        <h3>{project.cardTitle?.[locale] ?? project.title[locale]}</h3>
        <p className="project-summary">{project.summary[locale]}</p>
        <div className="tag-row">
          {project.tags.map((tag) => <span className="tag" key={tag.ja}>{tag[locale]}</span>)}
        </div>
      </div>
    </article>
  );
}

function EvidenceImage({ evidence, locale, zoomed = false }: { evidence: ProjectEvidence; locale: Locale; zoomed?: boolean }) {
  const size = evidence.kind === "aio" ? { width: 1042, height: 1571 } : { width: 1311, height: 852 };
  return (
    <span className={"evidence-image evidence-" + evidence.kind + (zoomed ? " is-zoomed" : "")}>
      <img src={evidence.image} alt={evidence.alt[locale]} width={size.width} height={size.height} loading="lazy" />
      <span className="evidence-outline evidence-outline-first" aria-hidden="true" />
      {evidence.kind === "seo" && <span className="evidence-outline evidence-outline-second" aria-hidden="true" />}
    </span>
  );
}

function CaseScreens({ screens, locale }: { screens: NonNullable<Project["screens"]>; locale: Locale }) {
  return (
    <div className="case-screens">
      <p>{locale === "ja" ? "実際の画面の抜粋です。名前や金額などはぼかしています。画像を押すと拡大します。" : "Excerpts from the live screens, with names and amounts blurred. Select an image to enlarge it."}</p>
      <div>{screens.map((screen) => (
        <figure key={screen.image}>
          <a href={screen.image} target="_blank" rel="noopener noreferrer"><img src={screen.image} alt={screen.caption[locale]} loading="lazy" /></a>
          <figcaption>{screen.caption[locale]}</figcaption>
        </figure>
      ))}</div>
    </div>
  );
}

function ProjectDialog({
  project,
  locale,
  onClose,
}: {
  project: Project;
  locale: Locale;
  onClose: () => void;
}) {
  const t = copy[locale];
  const work = workProfiles[project.id];
  const closeRef = useRef<HTMLButtonElement>(null);
  const zoomBackRef = useRef<HTMLButtonElement>(null);
  const dialogRef = useRef<HTMLDivElement>(null);
  const dialogScrollRef = useRef<HTMLDivElement>(null);
  const zoomScrollRef = useRef<HTMLDivElement>(null);
  const savedDetailScrollRef = useRef(0);
  const evidenceTriggerKindRef = useRef<ProjectEvidence["kind"] | null>(null);
  const [alternate, setAlternate] = useState(false);
  const [zoomEvidence, setZoomEvidence] = useState<ProjectEvidence | null>(null);
  useEffect(() => {
    closeRef.current?.focus();
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => { document.body.style.overflow = previousOverflow; };
  }, []);
  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        if (zoomEvidence) setZoomEvidence(null);
        else onClose();
      }
      if (event.key !== "Tab") return;
      const focusable = dialogRef.current?.querySelectorAll<HTMLElement>("button, a[href], summary");
      if (!focusable?.length) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => { window.removeEventListener("keydown", onKeyDown); };
  }, [onClose, zoomEvidence]);
  useEffect(() => {
    if (zoomEvidence) {
      zoomBackRef.current?.focus();
      if (zoomScrollRef.current) zoomScrollRef.current.scrollTop = zoomEvidence.kind === "aio" ? 750 : 90;
    } else if (evidenceTriggerKindRef.current) {
      if (dialogScrollRef.current) dialogScrollRef.current.scrollTop = savedDetailScrollRef.current;
      dialogRef.current?.querySelector<HTMLButtonElement>(`[data-evidence-kind="${evidenceTriggerKindRef.current}"]`)?.focus({ preventScroll: true });
    }
  }, [zoomEvidence]);
  const source = alternate && project.alternateImage ? project.alternateImage : project.fullImage || project.image;
  const projectImage = project.image ? (
    <div className={"dialog-image" + (project.longImage ? " long-image" : "") + (project.featured ? " workflow-illustration" : "")}>
      <img src={source} alt={alternate ? project.title[locale] + " — 2" : project.alt[locale]} />
    </div>
  ) : null;
  return (
    <div className="dialog-backdrop" onPointerDown={(event) => {
      if (event.target === event.currentTarget) onClose();
    }}>
      <div className="project-dialog" role="dialog" aria-modal="true" aria-label={t.modalLabel + " : " + project.title[locale]} ref={dialogRef}>
        <div className="dialog-topline">
          <span>{project.category[locale]}</span>
          <button className="dialog-close" type="button" ref={closeRef} onClick={onClose} aria-label={t.close}>
            <X size={21} strokeWidth={1.8} />
          </button>
        </div>
        <div className="dialog-scroll" ref={dialogScrollRef}>
          {zoomEvidence ? (
            <div className="evidence-zoom-view">
              <div className="evidence-zoom-heading">
                <button className="outline-action" type="button" ref={zoomBackRef} onClick={() => setZoomEvidence(null)}>
                  <ArrowRight className="back-arrow" size={16} /> {locale === "ja" ? "作品詳細に戻る" : "Back to project"}
                </button>
                <h2>{zoomEvidence.title[locale]}</h2>
              </div>
              <div className="evidence-zoom-scroll" ref={zoomScrollRef}><EvidenceImage evidence={zoomEvidence} locale={locale} zoomed /></div>
              <p className="evidence-zoom-caption">{zoomEvidence.caption[locale]}</p>
            </div>
          ) : (
          <>
          {!project.featured && projectImage}
          <div className="dialog-copy">
            <div>
              <h2>{project.dialogSubtitle ? <>{project.cardTitle?.[locale]}<span className="dialog-title-subtitle">{project.dialogSubtitle[locale]}</span></> : project.title[locale]}</h2>
              {project.status && <span className="status-label">{project.status[locale]}</span>}
              <p>{project.detail[locale]}</p>
            </div>
            <div className="dialog-links">
              {project.caseStudy?.report === "ouchi-seo" && (
                <button className="outline-action seo-report-jump" type="button" onClick={() => {
                  const report = dialogRef.current?.querySelector<HTMLElement>(".seo-report");
                  const scroller = dialogScrollRef.current;
                  report?.focus({ preventScroll: true });
                  if (report && scroller) {
                    scroller.scrollTo({ top: scroller.scrollTop + report.getBoundingClientRect().top - scroller.getBoundingClientRect().top, behavior: "instant" });
                  }
                }}>
                  {locale === "ja" ? "SEO改善レポートを見る" : "View SEO progress report"} <ArrowDown size={16} />
                </button>
              )}
              {project.alternateImage && (
                <button className="outline-action" type="button" onClick={() => setAlternate((value) => !value)}>
                  {t.nextImage} <ArrowRight size={16} />
                </button>
              )}
              {project.href && (
                <a className="outline-action" href={project.href} target="_blank" rel="noopener noreferrer">
                  {t.visit} <ExternalLink size={16} />
                </a>
              )}
            </div>
          </div>
          {work && (
            <div className="project-work">
              <section className="case-study-section">
                <h3>{locale === "ja" ? "担当工程・役割" : "My role and responsibilities"}</h3>
                <p>{work.role[locale]}</p>
              </section>
              <section className="case-study-section">
                <h3>{locale === "ja" ? "使用技術・実装" : "Technology and implementation"}</h3>
                <dl>{work.stack.map(({ tool, use }) => (
                  <div key={tool}><dt>{tool}</dt><dd>{use[locale]}</dd></div>
                ))}</dl>
              </section>
            </div>
          )}
          {project.featured && projectImage}
          {project.screens && <div className="dialog-screens"><CaseScreens screens={project.screens} locale={locale} /></div>}
          {project.caseStudy && (
            <div className="case-study">
              <div className="case-study-sections">
                {project.caseStudy.sections.map((section) => (
                  <section className="case-study-section" key={section.heading.ja}>
                    <h3>{section.heading[locale]}</h3>
                    <p>{section.body[locale]}</p>
                  </section>
                ))}
              </div>
              {project.caseStudy.evidence.length > 0 && <div className="case-study-evidence">
                {project.caseStudy.evidence.map((evidence) => (
                  <figure className="evidence-card" key={evidence.kind}>
                    <h3>{evidence.title[locale]}</h3>
                    <button className="evidence-preview" type="button" data-evidence-kind={evidence.kind} onClick={() => {
                      savedDetailScrollRef.current = dialogScrollRef.current?.scrollTop ?? 0;
                      evidenceTriggerKindRef.current = evidence.kind;
                      setZoomEvidence(evidence);
                    }} aria-label={(locale === "ja" ? "画像全体を拡大 : " : "Expand full image: ") + evidence.title[locale]}>
                      <EvidenceImage evidence={evidence} locale={locale} />
                      <span className="evidence-expand"><Maximize2 size={16} />{locale === "ja" ? "画像全体を拡大" : "Expand full image"}</span>
                    </button>
                    <figcaption>{evidence.caption[locale]}</figcaption>
                    <div className="evidence-readout">
                      {evidence.highlights.map((highlight) => <p key={highlight.ja}>{highlight[locale]}</p>)}
                    </div>
                  </figure>
                ))}
              </div>}
            </div>
          )}
          </>
          )}
        </div>
      </div>
    </div>
  );
}

export function PortfolioSite({ locale }: { locale: Locale }) {
  const t = copy[locale];
  const [menuOpen, setMenuOpen] = useState(false);
  const [showAll, setShowAll] = useState(false);
  const [selected, setSelected] = useState<Project | null>(null);
  const [motionOff, setMotionOff] = useState(false);
  const [systemReduced, setSystemReduced] = useState(false);
  const [motionReady, setMotionReady] = useState(false);
  const [active, setActive] = useState<string>("");
  const triggerRef = useRef<HTMLButtonElement | null>(null);
  const progressRef = useRef<HTMLDivElement>(null);
  const siteRef = useRef<HTMLDivElement>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!menuOpen) return;
    const escape = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setMenuOpen(false);
      menuButtonRef.current?.focus();
    };
    window.addEventListener("keydown", escape);
    return () => window.removeEventListener("keydown", escape);
  }, [menuOpen]);

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const saved = window.localStorage.getItem("ryutaro-motion");
    const frame = requestAnimationFrame(() => {
      setSystemReduced(media.matches);
      setMotionOff(saved === "off" || media.matches);
      setMotionReady(true);
    });
    const onChange = () => {
      setSystemReduced(media.matches);
      setMotionOff(window.localStorage.getItem("ryutaro-motion") === "off" || media.matches);
    };
    media.addEventListener("change", onChange);
    return () => {
      cancelAnimationFrame(frame);
      media.removeEventListener("change", onChange);
    };
  }, []);

  useSiteMotion(siteRef, motionOff, motionReady, showAll);

  useEffect(() => {
    let ticking = false;
    let scrollFrame = 0;
    let springFrame = 0;
    let currentProgress = 0;
    let targetProgress = 0;
    let velocity = 0;
    let last = 0;
    const spring = (now: number) => {
      const dt = Math.min(last ? (now - last) / 1000 : 1 / 60, 1 / 30);
      last = now;
      velocity += ((targetProgress - currentProgress) * 100 - velocity * 30) * dt;
      currentProgress += velocity * dt;
      const moving = Math.abs(targetProgress - currentProgress) + Math.abs(velocity) > .0001;
      if (!moving) { currentProgress = targetProgress; velocity = 0; last = 0; }
      if (progressRef.current) progressRef.current.style.transform = `scaleX(${currentProgress})`;
      springFrame = moving ? requestAnimationFrame(spring) : 0;
    };
    const update = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      targetProgress = max > 0 ? window.scrollY / max : 0;
      if (motionOff) {
        currentProgress = targetProgress;
        if (progressRef.current) progressRef.current.style.transform = `scaleX(${targetProgress})`;
      } else if (!springFrame) springFrame = requestAnimationFrame(spring);
      siteRef.current?.toggleAttribute("data-scrolled", window.scrollY > 50);
      const offset = window.scrollY + window.innerHeight * 0.35;
      let current = "";
      anchors.forEach((id) => {
        const node = document.getElementById(id);
        if (node && node.offsetTop <= offset) current = id;
      });
      setActive((before) => before === current ? before : current);
      ticking = false;
    };
    const onScroll = () => {
      if (!ticking) {
        scrollFrame = requestAnimationFrame(update);
        ticking = true;
      }
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(scrollFrame);
      cancelAnimationFrame(springFrame);
    };
  }, [motionOff]);

  const openProject = useCallback((project: Project, trigger: HTMLButtonElement) => {
    triggerRef.current = trigger;
    setSelected(project);
  }, []);
  const closeProject = useCallback(() => {
    setSelected(null);
    requestAnimationFrame(() => triggerRef.current?.focus());
  }, []);
  const toggleMotion = () => {
    if (systemReduced) return;
    const next = !motionOff;
    setMotionOff(next);
    window.localStorage.setItem("ryutaro-motion", next ? "off" : "on");
  };
  const languagePath = locale === "ja" ? "/en/" : "/";
  const otherProjects = projects.filter((project) => !featuredCases.some((item) => item.id === project.id));
  return (
    <div className={"site-shell" + (motionReady && !motionOff ? " has-motion" : "")} data-motion={motionOff ? "off" : "on"} ref={siteRef}>
      <div className="pointer-light" aria-hidden="true" />
      <div className="scroll-progress" aria-hidden="true" ref={progressRef} />
      <header className="site-header">
        <nav className="nav-shell" aria-label={locale === "ja" ? "メインナビゲーション" : "Main navigation"}>
          <a className="brand" href="#top" aria-label={identity.name[locale] + " — Top"}>
            <span className="brand-mark">R<span>.</span>T</span>
            <span className="brand-word">R.T<span className="brand-dot">.</span></span>
          </a>
          <div className="desktop-links">
            {anchors.map((id, index) => (
              <a key={id} className={active === id ? "active" : ""} href={"#" + id}>{t.nav[index]}</a>
            ))}
          </div>
          <div className="nav-actions">
            <a className="language-link" href={languagePath} lang={locale === "ja" ? "en" : "ja"}>{locale === "ja" ? "EN" : "JP"}</a>
            <a className="hire-button" href="#contact">{t.hire} <ArrowUpRight size={15} /></a>
            <button className="mobile-menu-button" ref={menuButtonRef} type="button" aria-label={menuOpen ? t.close : "Menu"} aria-expanded={menuOpen} aria-controls="mobile-navigation" onClick={() => setMenuOpen((value) => !value)}>
              {menuOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </nav>
        <div className={"mobile-navigation" + (menuOpen ? " open" : "")} id="mobile-navigation" inert={!menuOpen} aria-hidden={!menuOpen}>
          {anchors.map((id, index) => (
            <a href={"#" + id} key={id} onClick={() => setMenuOpen(false)}>{t.nav[index]} <ArrowUpRight size={16} /></a>
          ))}
          <a href={languagePath} onClick={() => setMenuOpen(false)}>{t.language} <ArrowUpRight size={16} /></a>
        </div>
      </header>
      <aside className="social-rail" aria-label="Social profiles">
        <a href={identity.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub">GH</a>
        <span className="social-rail-line" />
        <span className="rail-text">PORTFOLIO / 2026</span>
      </aside>
      <main>
        <section className="hero" id="top">
          <MotionBackdrop stopped={!motionReady || motionOff} />
          <div className="hero-glow" aria-hidden="true" />
          <div className="hero-content">
            <h1>{t.heroLine}<br /><span>{t.heroAccent}</span></h1>
            <div className="hero-body">{t.heroBody.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}</div>
            <dl className="hero-facts">{t.facts.map(([value, label]) => <div key={value}><dt>{label}</dt><dd>{value}</dd></div>)}</dl>
            <div className="hero-buttons">
              <div className="magnetic-wrap"><a className="primary-action" href="#industries">{t.heroPrimary} <ArrowDown size={17} /></a></div>
              <div className="magnetic-wrap"><a className="secondary-action" href="#contact">{t.heroSecondary} <ArrowUpRight size={18} /></a></div>
            </div>
            <p className="hero-role">{identity.name[locale]}　<RoleText locale={locale} /></p>
          </div>
          <a className="scroll-cue" href="#industries"><MousePointer2 size={16} strokeWidth={1.5} /> {locale === "ja" ? "下へ" : "Scroll"} <ChevronDown size={15} /></a>
        </section>
        <section className="industries section" id="industries" aria-labelledby="industries-title">
          <div className="section-inner">
            <div className="section-heading">
              <h2 id="industries-title">{industryCopy[locale].title}</h2>
              <p>{industryCopy[locale].body}</p>
            </div>
            <table className="industry-table">
              <thead><tr>{industryCopy[locale].heads.map((head) => <th scope="col" key={head}>{head}</th>)}</tr></thead>
              <tbody>{industries.map((row) => (
                <tr key={row.id}>
                  <th scope="row">{row.field[locale]}</th>
                  <td>{row.problem[locale]}</td>
                  <td><button type="button" className="note-link" onClick={(event) => openProject(projects.find((p) => p.id === row.id)!, event.currentTarget)}>{row.built[locale]}<ArrowUpRight size={15} /></button></td>
                  <td><span className={"status-chip status-" + row.status}>{statusLabels[row.status][locale]}</span><span className="status-result">{row.result[locale]}</span></td>
                </tr>
              ))}</tbody>
            </table>
          </div>
        </section>
        <section className="agents section" id="cases" aria-labelledby="cases-title">
          <div className="section-inner">
            <div className="agent-editorial section-heading">
              <h2 id="cases-title">{casesIntro[locale].title}</h2>
              <p>{casesIntro[locale].body}</p>
            </div>
            {featuredCases.map((item) => {
              const project = projects.find((p) => p.id === item.id)!;
              return <article className="agent-entry" key={item.id}>
                <div className="agent-story">
                  <div className="agent-status">{item.status[locale]}</div>
                  <h3>{item.name[locale]}</h3>
                  <dl>{item.rows[locale].map(([key, value]) => <div key={key}><dt>{key}</dt><dd>{value}</dd></div>)}</dl>
                  <button className="note-link" type="button" onClick={(event) => openProject(project, event.currentTarget)}>{casesIntro[locale].detail}<ArrowUpRight size={16} /></button>
                </div>
                <figure className="agent-figure"><div><img src={project.image} alt={project.alt[locale]} loading="lazy" /></div><figcaption>{item.caption[locale]}</figcaption></figure>
                {project.screens && <CaseScreens screens={project.screens} locale={locale} />}
              </article>;
            })}
          </div>
        </section>
        <section className="projects section" id="projects">
          <div className="section-inner">
            <div className="section-heading projects-heading">
              <div className="projects-title-row">
                <h2>{t.projectsTitle}</h2>
                <button className="all-projects" type="button" aria-expanded={showAll} onClick={() => setShowAll((value) => !value)}>
                  {showAll ? t.viewLess : t.viewAll} <ArrowRight size={18} />
                </button>
              </div>
              <p>{t.projectsBody}</p>
            </div>
            <div className="project-grid">
              {(showAll ? otherProjects : otherProjects.slice(0, 4)).map((project, index) => (
                <ProjectCard key={project.id} index={index} project={project} locale={locale} onExpand={openProject} />
              ))}
            </div>
            <p className="project-note">{t.workNote}</p>
          </div>
        </section>
        <section className="request section" id="request" aria-labelledby="request-title">
          <div className="section-inner">
            <div className="section-heading"><h2 id="request-title">{requestGuide[locale].title}</h2></div>
            <div className="request-grid">
              <div>
                <h3>{requestGuide[locale].can}</h3>
                <ul>{requestGuide[locale].canItems.map((item) => <li key={item}>{item}</li>)}</ul>
              </div>
              <div>
                <h3>{requestGuide[locale].flow}</h3>
                <ol>{requestGuide[locale].flowItems.map((item) => <li key={item}>{item}</li>)}</ol>
              </div>
            </div>
            <dl className="request-terms">{requestGuide[locale].terms.map(([key, value]) => <div key={key}><dt>{key}</dt><dd>{value}</dd></div>)}</dl>
          </div>
        </section>
        <section className="about section" id="about">
          <div className="section-inner about-grid">
            <div className="about-copy">
              <h2>{t.aboutTitle}</h2>
              <div className="about-identity">
                <img src={identity.portrait} alt={locale === "ja" ? "R.T.の本人写真" : "Portrait of R.T."} width={283} height={345} loading="lazy" />
                <div><strong>{t.aboutLead}</strong><p className="about-role"><RoleText locale={locale} /></p></div>
              </div>
              <div className="about-body">{t.aboutBody.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}</div>
            </div>
            <div className="career-column">
              <h3>{career[locale].title}</h3>
              <ol className="career-list">{career[locale].items.map(([period, kind, body]) => <li key={period}><span>{period}</span><strong>{kind}</strong><p>{body}</p></li>)}</ol>
              <p className="career-license">{career[locale].license}</p>
              <section className="career-preferences" aria-labelledby="career-preferences-title">
                <h3 id="career-preferences-title">{t.interestsTitle}</h3>
                <ol>
                  {careerInterests.map((interest, index) => (
                    <li key={interest.ja}><span>{t.preferenceLabel[index]}</span>{interest[locale]}</li>
                  ))}
                </ol>
              </section>
            </div>
          </div>
        </section>
        <section className="contact section" id="contact">
          <div className="section-inner contact-inner">
            <h2>{t.contactTitle}</h2>
            <p>{t.contactBody}</p>
            <div className="contact-actions">
              <a className="primary-action" href={identity.wantedly} target="_blank" rel="noopener noreferrer">{t.contactPrimary} <ArrowUpRight size={18} /></a>
              <a className="secondary-action" href={identity.github} target="_blank" rel="noopener noreferrer">{t.contactSecondary} <ArrowUpRight size={18} /></a>
            </div>
            <div className="contact-light" aria-hidden="true" />
          </div>
        </section>
      </main>
      <footer className="footer">
        <div className="section-inner footer-inner">
          <span>{t.footer}</span>
          <div>
            <button type="button" className="footer-utility" aria-pressed={!motionOff} disabled={systemReduced} title={systemReduced ? (locale === "ja" ? "OSの動きを減らす設定を優先しています" : "Your system reduced-motion preference is active") : undefined} onClick={toggleMotion}>{systemReduced ? (locale === "ja" ? "OS設定で動きを抑制中" : "Reduced by system setting") : motionOff ? t.motionOn : t.motionOff}</button>
            <a className="footer-utility" href={languagePath} lang={locale === "ja" ? "en" : "ja"}>{t.language}</a>
            <a className="footer-utility" href="#top">↑ TOP</a>
          </div>
        </div>
      </footer>
      {selected && <ProjectDialog project={selected} locale={locale} onClose={closeProject} />}
    </div>
  );
}
