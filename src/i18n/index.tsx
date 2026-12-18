import * as React from "react";

import {
  certifications as certificationsSource,
  committees as committeesSource,
  navLinks as navLinksSource,
  profile as profileSource,
  projects as projectsSource,
  skillGroups as skillGroupsSource,
  systems as systemsSource,
  type CommitteeEntry,
  type Project,
  type SkillGroupId,
  type Tone,
} from "@/lib/content";
import {
  gallery as gallerySource,
  type GalleryItem,
} from "@/lib/gallery";
import {
  qaCases as qaCasesSource,
  qaDefects as qaDefectsSource,
  qaEnvironment,
  qaMetrics as qaMetricsSource,
  qaPhases as qaPhasesSource,
  qaScenarios as qaScenariosSource,
  qaScopeIn,
  qaScopeOut,
  qaSeverityLegend as qaSeveritySource,
  qaTools,
  type QaCase,
  type QaDefect,
  type QaMetric,
  type QaPhase,
  type QaScenario,
  type QaSeverityNote,
} from "@/lib/qa";
import {
  certificationCopyId,
  committeesId,
  galleryCopyId,
  navLabelsId,
  pipelineStepsId,
  profileId,
  projectCopyId,
  qaCopyId,
  qaCopyLabelsId,
  skillGroupCopyId,
  systemCopyId,
} from "./content-id";
import { en, id as idMessages, type MessageKey } from "./messages";

export type Lang = "en" | "id";

export type ProfileContent = {
  name: string;
  shortName: string;
  monogram: string;
  credential: string;
  title: string;
  resumeTitle: string;
  /** QA-targeted header line for the manual testing project. */
  qaTitle: string;
  availability: string;
  headline: string;
  bio: string;
  summary: string;
  /** QA-targeted summary used on /qa and in the printed PDF. */
  qaSummary: string;
  email: string;
  phone: string;
  phoneHref: string;
  linkedin: string;
  linkedinLabel: string;
  github: string;
  githubLabel: string;
  location: string;
  university: string;
  degree: string;
  gpa: string;
  educationPeriod: string;
  /** Testing-relevant coursework, surfaced on the résumé under Education. */
  coursework: string;
  languages: string[];
};

export type NavLinkContent = { label: string; href: string };

export type SkillGroupContent = {
  id: SkillGroupId;
  label: string;
  tone: Tone;
  blurb: string;
  skills: string[];
};

export type SystemContent = {
  title: string;
  detail: string;
  tone: Tone;
  icon: string;
};

export type CertificationContent = {
  name: string;
  issuer: string;
  period: string;
  tone: Tone;
};

export type ProjectFilterKey = "flagship" | "frontend" | "data" | "store" | "qa";

export type LocalizedProject = Project & { filterKeys: ProjectFilterKey[] };

export type QaContent = {
  metrics: QaMetric[];
  phases: QaPhase[];
  scenarios: QaScenario[];
  cases: QaCase[];
  defects: QaDefect[];
  severity: QaSeverityNote[];
  environment: string;
  scopeIn: string[];
  scopeOut: string[];
  tools: string[];
};

export type I18nValue = {
  lang: Lang;
  setLang: (lang: Lang) => void;
  toggleLang: () => void;
  t: (key: MessageKey, vars?: Record<string, string | number>) => string;
  profile: ProfileContent;
  navLinks: NavLinkContent[];
  projects: LocalizedProject[];
  skillGroups: SkillGroupContent[];
  systems: SystemContent[];
  certifications: CertificationContent[];
  committees: CommitteeEntry[];
  gallery: GalleryItem[];
  pipelineSteps: string[];
  qa: QaContent;
};

const STORAGE_KEY = "firli-lang";

function readInitialLang(): Lang {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved === "en" || saved === "id") return saved;
    if (navigator.language?.toLowerCase().startsWith("id")) return "id";
  } catch {
    // Storage can be blocked; the default below is still valid.
  }
  return "en";
}

/** Derived from the English source so filters survive translation. */
function projectFilterKeys(project: Project): ProjectFilterKey[] {
  const keys: ProjectFilterKey[] = [];
  if (project.flagship) keys.push("flagship");
  if (
    project.tags.some((tag) =>
      ["Store", "POS", "Retail Operations"].includes(tag),
    )
  ) {
    keys.push("store");
  }
  if (
    project.tags.some((tag) =>
      [
        "MCDM",
        "AHP",
        "SAW",
        "Data Science",
        "Data Quality",
        "Model QA",
      ].includes(tag),
    )
  ) {
    keys.push("data");
  }
  if (
    project.tags.some((tag) =>
      ["Manual Testing", "Test Case Design", "Regression Testing"].includes(
        tag,
      ),
    )
  ) {
    keys.push("qa");
  }
  if (
    project.role.includes("Front-End") ||
    project.role.includes("UI/UX")
  ) {
    keys.push("frontend");
  }
  return keys;
}

function buildContent(lang: Lang) {
  const isId = lang === "id";

  const profileBase = isId
    ? { ...profileSource, ...profileId }
    : { ...profileSource };
  const profile: ProfileContent = {
    ...profileBase,
    languages: [...profileBase.languages],
  };

  const navLinks: NavLinkContent[] = navLinksSource.map((link) => ({
    href: link.href,
    label: (isId ? navLabelsId[link.href] : undefined) ?? link.label,
  }));

  const projects: LocalizedProject[] = projectsSource.map((project) => {
    const copy = isId ? projectCopyId[project.slug] : undefined;
    const cover = project.cover
      ? { ...project.cover, alt: copy?.coverAlt ?? project.cover.alt }
      : undefined;

    return {
      ...project,
      ...(copy
        ? {
            title: copy.title,
            org: copy.org,
            tagline: copy.tagline,
            summary: copy.summary,
            role: copy.role,
            metrics: copy.metrics,
            resume: { ...project.resume, ...copy.resume },
          }
        : {}),
      cover,
      filterKeys: projectFilterKeys(project),
    };
  });

  const skillGroups: SkillGroupContent[] = skillGroupsSource.map((group) => {
    const copy = isId ? skillGroupCopyId[group.id] : undefined;
    return copy ? { ...group, ...copy } : { ...group };
  });

  const systems: SystemContent[] = systemsSource.map((system) => {
    const copy = isId ? systemCopyId[system.icon] : undefined;
    return copy ? { ...system, ...copy } : { ...system };
  });

  const certifications: CertificationContent[] = certificationsSource.map(
    (cert, index) => {
      const copy = isId ? certificationCopyId[index] : undefined;
      return copy ? { ...cert, ...copy } : { ...cert };
    },
  );

  const committees: CommitteeEntry[] = committeesSource.map((entry, index) => {
    const copy = isId ? committeesId[index] : undefined;
    return copy ? { ...entry, ...copy } : { ...entry };
  });

  const gallery: GalleryItem[] = gallerySource.map((item) => {
    const copy = isId ? galleryCopyId[item.slug] : undefined;
    return copy ? { ...item, ...copy } : { ...item };
  });

  const pipelineSteps = isId
    ? pipelineStepsId
    : ["pairwise", "consistency", "weights", "SAW rank"];

  const qa: QaContent = buildQaContent(lang);

  return {
    profile,
    navLinks,
    projects,
    skillGroups,
    systems,
    certifications,
    committees,
    gallery,
    pipelineSteps,
    qa,
  };
}

/** English copy lives in `src/lib/qa.ts`; only the overrides are here. */
function buildQaContent(lang: Lang): QaContent {
  const isId = lang === "id";

  return {
    metrics: qaMetricsSource.map((metric) => {
      const copy = isId ? qaCopyId.metrics[metric.label] : undefined;
      return copy ? { ...metric, ...copy } : { ...metric };
    }),
    phases: qaPhasesSource.map((phase) => {
      const copy = isId ? qaCopyId.phases[phase.id] : undefined;
      return copy ? { ...phase, ...copy } : { ...phase };
    }),
    scenarios: qaScenariosSource.map((scenario) => {
      const copy = isId ? qaCopyId.scenarios[scenario.id] : undefined;
      return copy ? { ...scenario, ...copy } : { ...scenario };
    }),
    cases: qaCasesSource.map((item) => {
      const copy = isId ? qaCopyId.cases[item.id] : undefined;
      return copy ? { ...item, ...copy } : { ...item };
    }),
    defects: qaDefectsSource.map((defect) => {
      const copy = isId ? qaCopyId.defects[defect.id] : undefined;
      return copy ? { ...defect, ...copy } : { ...defect };
    }),
    severity: qaSeveritySource.map((note) => {
      const copy = isId ? qaCopyId.severity[note.id] : undefined;
      return copy ? { ...note, ...copy } : { ...note };
    }),
    environment: isId ? qaCopyLabelsId.environment : qaEnvironment,
    scopeIn: isId ? qaCopyLabelsId.scopeIn : qaScopeIn,
    scopeOut: isId ? qaCopyLabelsId.scopeOut : qaScopeOut,
    tools: isId ? qaCopyLabelsId.tools : qaTools,
  };
}

const I18nContext = React.createContext<I18nValue | null>(null);

export function I18nProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLangState] = React.useState<Lang>(readInitialLang);

  const setLang = React.useCallback((next: Lang) => {
    setLangState(next);
    try {
      localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // Persistence is a nicety; switching still works for this session.
    }
  }, []);

  const toggleLang = React.useCallback(() => {
    setLang(lang === "en" ? "id" : "en");
  }, [lang, setLang]);

  React.useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  const t = React.useCallback(
    (key: MessageKey, vars?: Record<string, string | number>) => {
      const template = (lang === "id" ? idMessages : en)[key] ?? en[key];
      if (!vars) return template;
      return template.replace(/\{(\w+)\}/g, (match, name: string) =>
        name in vars ? String(vars[name]) : match,
      );
    },
    [lang],
  );

  const value = React.useMemo<I18nValue>(
    () => ({ lang, setLang, toggleLang, t, ...buildContent(lang) }),
    [lang, setLang, toggleLang, t],
  );

  return (
    <I18nContext.Provider value={value}>{children}</I18nContext.Provider>
  );
}

// The provider and its hook stay together on purpose: splitting them would
// force every consumer to import from two paths for no real benefit.
// eslint-disable-next-line react-refresh/only-export-components
export function useI18n(): I18nValue {
  const value = React.useContext(I18nContext);
  if (!value) {
    throw new Error("useI18n must be used inside <I18nProvider>.");
  }
  return value;
}
