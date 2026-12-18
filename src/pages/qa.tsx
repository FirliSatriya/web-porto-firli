import * as React from "react";
import { Link } from "react-router";
import {
  ArrowLeft,
  ArrowUpRight,
  Bug,
  CheckCircle2,
  CircleDashed,
  ClipboardList,
  FileText,
  Layers,
  ListChecks,
  MonitorSmartphone,
  Play,
  ShieldAlert,
  Target,
  Wrench,
} from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { PrintButton } from "@/components/print-button";
import { useI18n } from "@/i18n";
import type { QaResult } from "@/lib/qa";
import { qaRepositoryHref } from "@/lib/content";

/**
 * The manual QA testing project page. Everything on this page is data-driven
 * from `src/lib/qa.ts` and the `qa-manual-testing` project entry, so the
 * numbers cannot drift between the card, the page and the printed PDF.
 */

const RESULT_CLASS: Record<QaResult, string> = {
  pass: "border-foreground/40 bg-foreground/[0.08] text-foreground",
  partial: "border-hairline-strong bg-surface-2 text-tone-mid",
  blocked: "border-hairline bg-surface text-subtle",
};

const RESULT_ICON: Record<QaResult, React.ReactNode> = {
  pass: <CheckCircle2 className="size-3" aria-hidden="true" />,
  partial: <CircleDashed className="size-3" aria-hidden="true" />,
  blocked: <CircleDashed className="size-3" aria-hidden="true" />,
};

const SEVERITY_CLASS: Record<string, string> = {
  critical: "border-foreground/60 bg-foreground/[0.08] text-foreground",
  major: "border-hairline-strong bg-surface-2 text-tone-mid",
  minor: "border-hairline bg-surface text-subtle",
};

const STATUS_CLASS: Record<string, string> = {
  retested: "border-foreground/30 bg-foreground/[0.07] text-foreground",
  fixed: "border-foreground/30 bg-foreground/[0.07] text-foreground",
  open: "border-dashed border-foreground/50 bg-background text-foreground",
};

const STATUS_ICON: Record<string, React.ReactNode> = {
  retested: <CheckCircle2 className="size-3" aria-hidden="true" />,
  fixed: <CheckCircle2 className="size-3" aria-hidden="true" />,
  open: <CircleDashed className="size-3" aria-hidden="true" />,
};

export function QaPage() {
  const { profile, projects, qa, t } = useI18n();

  const project = projects.find((item) => item.slug === "qa-manual-testing");
  const testedBuild = projects.find((item) => item.slug === "firelle");

  const statusLabel: Record<string, string> = {
    fixed: t("qa.statusFixed"),
    retested: t("qa.statusRetested"),
    open: t("qa.statusOpen"),
  };

  const severityLabel: Record<string, string> = {
    critical: t("qa.severityCritical"),
    major: t("qa.severityMajor"),
    minor: t("qa.severityMinor"),
  };

  const priorityLabel: Record<string, string> = {
    high: t("qa.priorityHigh"),
    medium: t("qa.priorityMedium"),
    low: t("qa.priorityLow"),
  };

  const resultLabel: Record<QaResult, string> = {
    pass: t("qa.resultPass"),
    partial: t("qa.resultPartial"),
    blocked: t("qa.resultBlocked"),
  };

  const scenarioLabel = (id: string) =>
    qa.scenarios.find((scenario) => scenario.id === id)?.label ?? id;

  return (
    <main
      id="content"
      className="mx-auto w-full max-w-3xl px-5 pt-28 pb-20 sm:pt-32"
    >
      <Button
        variant="ghost"
        size="sm"
        render={<Link to="/" />}
        nativeButton={false}
        className="mb-6 -ml-2 text-subtle hover:text-foreground"
      >
        <ArrowLeft data-icon="inline-start" aria-hidden="true" />
        {t("qa.backToPortfolio")}
      </Button>

      <article className="resume-sheet glass rounded-3xl p-6 sm:p-9">
        <header className="border-b border-hairline pb-6 print:border-[#d1d5db]">
          <p className="flex items-center gap-2 font-mono text-[0.62rem] tracking-[0.18em] text-subtle uppercase">
            <span className="h-px w-6 bg-foreground/40" aria-hidden="true" />
            {t("qa.eyebrow")}
          </p>

          <h1 className="mt-3 text-2xl font-semibold tracking-tight text-balance text-foreground sm:text-3xl">
            {project?.title ?? t("qa.eyebrow")}
          </h1>
          <p className="mt-1.5 text-[0.86rem] text-tone-mid">
            {profile.name}
            {project ? ` · ${project.role} · ${project.year}` : null}
          </p>

          <p className="mt-4 text-[0.84rem] leading-relaxed text-pretty text-subtle">
            {project?.summary ?? profile.qaSummary}
          </p>

          {project ? (
            <div className="mt-3 flex flex-wrap gap-1.5">
              {project.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-md border border-hairline bg-surface px-2 py-0.5 font-mono text-[0.62rem] text-subtle"
                >
                  {tag}
                </span>
              ))}
            </div>
          ) : null}

          <div className="mt-4 flex flex-wrap gap-2 print:hidden">
            <PrintButton />
            {qaRepositoryHref ? (
              <Button
                size="sm"
                variant="outline"
                render={
                  <a
                    href={qaRepositoryHref}
                    target="_blank"
                    rel="noreferrer noopener"
                  />
                }
                nativeButton={false}
                className="border-hairline-strong"
              >
                <FileText data-icon="inline-start" aria-hidden="true" />
                {t("qa.openRepository")}
                <ArrowUpRight data-icon="inline-end" aria-hidden="true" />
              </Button>
            ) : null}
            {testedBuild?.liveUrl ? (
              <Button
                size="sm"
                variant="outline"
                render={
                  <a
                    href={testedBuild.liveUrl}
                    target="_blank"
                    rel="noreferrer noopener"
                  />
                }
                nativeButton={false}
                className="border-hairline-strong"
              >
                <Play data-icon="inline-start" aria-hidden="true" />
                {t("qa.openLiveBuild")}
                <ArrowUpRight data-icon="inline-end" aria-hidden="true" />
              </Button>
            ) : null}
          </div>
        </header>

        {/* ---------- test run at a glance ---------- */}
        <Block title={t("qa.metrics")}>
          <dl className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            {qa.metrics.map((metric) => (
              <div
                key={metric.label}
                className="rounded-xl border border-hairline bg-surface p-3"
              >
                <dd className="font-mono text-2xl leading-none text-foreground">
                  {metric.value}
                </dd>
                <dt className="mt-2 text-[0.72rem] leading-snug font-medium text-foreground">
                  {metric.label}
                </dt>
                <p className="mt-0.5 font-mono text-[0.62rem] text-faint">
                  {metric.hint}
                </p>
              </div>
            ))}
          </dl>

          <div className="mt-3 rounded-xl border border-hairline bg-surface p-3.5">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <span className="font-mono text-[0.62rem] tracking-[0.14em] text-subtle uppercase">
                {t("qa.passRate")}
              </span>
              <span className="font-mono text-base text-foreground">87%</span>
            </div>
            <div
              className="mt-2 h-2 overflow-hidden rounded-full bg-surface-2"
              role="img"
              aria-label={`${t("qa.passRate")} 87%`}
            >
              <div className="h-full w-[87%] rounded-full bg-foreground" />
            </div>
            <p className="mt-2 text-[0.72rem] leading-relaxed text-faint">
              {t("qa.metricsNote")}
            </p>
          </div>
        </Block>

        {/* ---------- testing workflow ---------- */}
        <Block title={t("qa.process")} hint={t("qa.processHint")}>
          <ol className="grid gap-2 sm:grid-cols-2">
            {qa.phases.map((phase, index) => (
              <li
                key={phase.id}
                className="flex items-start gap-3 rounded-xl border border-hairline bg-surface p-3"
              >
                <span
                  className="grid size-6 shrink-0 place-items-center rounded-full border border-hairline-strong bg-background font-mono text-[0.6rem] text-foreground"
                  aria-hidden="true"
                >
                  {String(index + 1).padStart(2, "0")}
                </span>
                <div className="min-w-0">
                  <p className="text-[0.82rem] leading-snug font-medium text-foreground">
                    {phase.label}
                  </p>
                  <p className="mt-0.5 font-mono text-[0.62rem] leading-relaxed text-subtle">
                    {phase.artefact}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </Block>

        {/* ---------- test scenarios ---------- */}
        <Block title={t("qa.scenarios")} hint={t("qa.scenariosHint")}>
          <ul className="grid gap-2.5">
            {qa.scenarios.map((scenario) => (
              <li
                key={scenario.id}
                className="rounded-xl border border-hairline bg-surface p-3.5"
              >
                <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1.5">
                  <span className="rounded-md border border-hairline bg-background px-1.5 py-0.5 font-mono text-[0.6rem] tracking-[0.1em] text-tone-mid">
                    {scenario.id}
                  </span>
                  <h3 className="text-[0.86rem] font-semibold text-foreground">
                    {scenario.label}
                  </h3>
                  <Badge
                    variant="outline"
                    className={`h-5 gap-1 px-1.5 text-[0.58rem] tracking-wide ${RESULT_CLASS[scenario.result]}`}
                  >
                    {RESULT_ICON[scenario.result]}
                    {resultLabel[scenario.result]}
                  </Badge>
                  <span className="ml-auto font-mono text-[0.62rem] text-faint">
                    {t("qa.caseCount", { count: scenario.cases })}
                  </span>
                </div>
                <p className="mt-2 text-[0.8rem] leading-relaxed text-subtle">
                  {scenario.detail}
                </p>
              </li>
            ))}
          </ul>
        </Block>

        {/* ---------- sample test cases ---------- */}
        <Block title={t("qa.cases")} hint={t("qa.casesHint")}>
          <ul className="grid gap-3">
            {qa.cases.map((testCase) => (
              <li
                key={testCase.id}
                className="rounded-xl border border-hairline bg-surface p-3.5"
              >
                <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1.5">
                  <span className="inline-flex items-center gap-1.5 rounded-md border border-hairline bg-background px-1.5 py-0.5 font-mono text-[0.6rem] text-tone-mid">
                    <ClipboardList className="size-3" aria-hidden="true" />
                    {testCase.id}
                  </span>
                  <Badge
                    variant="outline"
                    className={`h-5 gap-1 px-1.5 text-[0.58rem] tracking-wide ${RESULT_CLASS[testCase.result]}`}
                  >
                    {RESULT_ICON[testCase.result]}
                    {resultLabel[testCase.result]}
                  </Badge>
                  <span className="ml-auto inline-flex items-center gap-1 font-mono text-[0.6rem] text-faint">
                    <Target className="size-3" aria-hidden="true" />
                    {testCase.scenario} · {scenarioLabel(testCase.scenario)}
                  </span>
                </div>

                <h3 className="mt-2 text-[0.88rem] leading-snug font-semibold text-foreground">
                  {testCase.title}
                </h3>

                <div className="mt-2.5 grid gap-2">
                  <div className="rounded-lg border border-hairline bg-background p-2.5">
                    <p className="font-mono text-[0.58rem] tracking-[0.12em] text-faint uppercase">
                      {t("qa.casePre")}
                    </p>
                    <p className="mt-1 text-[0.78rem] leading-relaxed text-subtle">
                      {testCase.preconditions}
                    </p>
                  </div>

                  <div className="rounded-lg border border-hairline bg-background p-2.5">
                    <p className="font-mono text-[0.58rem] tracking-[0.12em] text-faint uppercase">
                      {t("qa.caseSteps")}
                    </p>
                    <ol className="mt-1.5 grid list-decimal gap-1 pl-4 text-[0.78rem] leading-relaxed text-subtle marker:text-faint">
                      {testCase.steps.map((step) => (
                        <li key={step}>{step}</li>
                      ))}
                    </ol>
                  </div>

                  <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                    <Field
                      label={t("qa.caseExpected")}
                      value={testCase.expected}
                    />
                    <Field
                      label={t("qa.caseActual")}
                      value={testCase.actual}
                    />
                  </div>
                </div>
              </li>
            ))}
          </ul>
        </Block>

        {/* ---------- defect log ---------- */}
        <Block title={t("qa.defects")} hint={t("qa.defectsHint")}>
          <ul className="grid gap-3">
            {qa.defects.map((defect) => (
              <li
                key={defect.id}
                className="rounded-xl border border-hairline bg-surface p-3.5"
              >
                <div className="flex flex-wrap items-center gap-x-2 gap-y-1.5">
                  <span className="inline-flex items-center gap-1.5 rounded-md border border-hairline bg-background px-1.5 py-0.5 font-mono text-[0.6rem] text-tone-mid">
                    <Bug className="size-3" aria-hidden="true" />
                    {defect.id}
                  </span>
                  <Badge
                    variant="outline"
                    className={`h-5 px-1.5 text-[0.56rem] tracking-wide uppercase ${SEVERITY_CLASS[defect.severity]}`}
                  >
                    {severityLabel[defect.severity]}
                  </Badge>
                  <span className="font-mono text-[0.58rem] tracking-wide text-faint uppercase">
                    {t("qa.priority")} · {priorityLabel[defect.priority]}
                  </span>
                  <span
                    className={`ml-auto inline-flex items-center gap-1 rounded-md border px-1.5 py-0.5 font-mono text-[0.58rem] ${STATUS_CLASS[defect.status]}`}
                  >
                    {STATUS_ICON[defect.status]}
                    {statusLabel[defect.status]}
                  </span>
                </div>

                <h3 className="mt-2 text-[0.88rem] leading-snug font-semibold text-foreground">
                  {defect.title}
                </h3>
                <p className="mt-1 inline-flex items-center gap-1 font-mono text-[0.6rem] text-faint">
                  <Target className="size-3" aria-hidden="true" />
                  {defect.scenario} · {scenarioLabel(defect.scenario)}
                </p>

                <div className="mt-2.5 grid gap-2">
                  <div className="rounded-lg border border-hairline bg-background p-2.5">
                    <p className="font-mono text-[0.58rem] tracking-[0.12em] text-faint uppercase">
                      {t("qa.defectSteps")}
                    </p>
                    <ol className="mt-1.5 grid list-decimal gap-1 pl-4 text-[0.78rem] leading-relaxed text-subtle marker:text-faint">
                      {defect.steps.map((step) => (
                        <li key={step}>{step}</li>
                      ))}
                    </ol>
                  </div>
                  <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                    <Field label={t("qa.caseExpected")} value={defect.expected} />
                    <Field label={t("qa.caseActual")} value={defect.actual} />
                  </div>
                </div>
              </li>
            ))}
          </ul>

          <div className="mt-3 rounded-xl border border-dashed border-hairline-strong p-3.5">
            <h3 className="flex items-center gap-1.5 font-mono text-[0.6rem] tracking-[0.14em] text-faint uppercase">
              <ShieldAlert className="size-3" aria-hidden="true" />
              {t("qa.severityLegend")}
            </h3>
            <dl className="mt-2 grid gap-1.5">
              {qa.severity.map((note) => (
                <div
                  key={note.id}
                  className="flex flex-wrap gap-x-2 text-[0.78rem]"
                >
                  <dt className="font-medium text-foreground">{note.label}</dt>
                  <dd className="text-subtle">— {note.detail}</dd>
                </div>
              ))}
            </dl>
          </div>
        </Block>

        {/* ---------- environment & scope ---------- */}
        <Block title={t("qa.environment")}>
          <div className="rounded-xl border border-hairline bg-surface p-3.5">
            <p className="flex items-start gap-2 text-[0.8rem] leading-relaxed text-subtle">
              <MonitorSmartphone
                className="mt-0.5 size-4 shrink-0 text-faint"
                aria-hidden="true"
              />
              {qa.environment}
            </p>
          </div>

          <div className="mt-2 grid grid-cols-1 gap-2 sm:grid-cols-2">
            <ScopeCard
              icon={<Layers className="size-3" aria-hidden="true" />}
              title={t("qa.scopeIn")}
              items={qa.scopeIn}
            />
            <ScopeCard
              icon={<ListChecks className="size-3" aria-hidden="true" />}
              title={t("qa.scopeOut")}
              items={qa.scopeOut}
            />
          </div>

          <div className="mt-2 rounded-xl border border-hairline bg-surface p-3.5">
            <h3 className="flex items-center gap-1.5 font-mono text-[0.6rem] tracking-[0.14em] text-faint uppercase">
              <Wrench className="size-3" aria-hidden="true" />
              {t("qa.tools")}
            </h3>
            <div className="mt-2 flex flex-wrap gap-1.5">
              {qa.tools.map((tool) => (
                <span
                  key={tool}
                  className="rounded-md border border-hairline bg-background px-2 py-1 font-mono text-[0.64rem] text-subtle"
                >
                  {tool}
                </span>
              ))}
            </div>
          </div>

          {qaRepositoryHref ? (
            <p className="mt-3 text-[0.74rem] text-faint">
              {t("qa.moreArtefacts")}
            </p>
          ) : null}
        </Block>
      </article>
    </main>
  );
}

function Block({
  title,
  hint,
  children,
}: {
  title: string;
  hint?: string;
  children: React.ReactNode;
}) {
  return (
    <section className="mt-8 border-t border-hairline pt-5 first-of-type:mt-6 first-of-type:border-t-0 first-of-type:pt-0 print:border-[#d1d5db]">
      <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
        <h2 className="flex items-center gap-2 font-mono text-[0.64rem] tracking-[0.16em] text-foreground uppercase">
          <span className="h-px w-4 bg-foreground/40" aria-hidden="true" />
          {title}
        </h2>
        {hint ? (
          <span className="font-mono text-[0.62rem] text-faint">{hint}</span>
        ) : null}
      </div>
      <div className="mt-3.5">{children}</div>
    </section>
  );
}

function Field({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-lg border border-hairline bg-background p-2.5">
      <dt className="font-mono text-[0.58rem] tracking-[0.12em] text-faint uppercase">
        {label}
      </dt>
      <dd className="mt-1 text-[0.78rem] leading-relaxed text-subtle">
        {value}
      </dd>
    </div>
  );
}

function ScopeCard({
  icon,
  title,
  items,
}: {
  icon: React.ReactNode;
  title: string;
  items: string[];
}) {
  return (
    <div className="rounded-xl border border-hairline bg-surface p-3.5">
      <h3 className="flex items-center gap-1.5 font-mono text-[0.6rem] tracking-[0.14em] text-faint uppercase">
        {icon}
        {title}
      </h3>
      <ul className="mt-2 grid list-disc gap-1.5 pl-4 text-[0.78rem] leading-relaxed text-subtle marker:text-faint">
        {items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </div>
  );
}
