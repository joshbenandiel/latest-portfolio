import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Cover } from "@/components/Cover";
import { ROUTE } from "@/constants/routes";
import { PROJECT_PAGE } from "@/constants/text";
import { projects } from "@/content/projects";
import styles from "./page.module.css";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);
  return { title: project?.title, description: project?.summary };
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const index = projects.findIndex((project) => project.slug === slug);
  if (index === -1) notFound();

  const project = projects[index];
  const next = projects[(index + 1) % projects.length];

  const facts = [
    { label: PROJECT_PAGE.role, value: project.role },
    { label: PROJECT_PAGE.dates, value: project.dates },
    { label: PROJECT_PAGE.technology, value: project.technology.join(", ") },
    { label: PROJECT_PAGE.links, value: project.links },
  ];
  const sections = [
    { title: PROJECT_PAGE.problem, body: project.problem },
    { title: PROJECT_PAGE.decision, body: project.decision },
    { title: PROJECT_PAGE.result, body: project.result },
    { title: PROJECT_PAGE.lookingBack, body: project.lookingBack },
  ];

  return (
    <article className={`container ${styles.article}`}>
      <div className={styles.intro}>
        <h1>{project.title}</h1>
        <p className={styles.summary}>{project.summary}</p>
        <dl className={styles.facts}>
          {facts.map(({ label, value }) => (
            <div key={label}>
              <dt>{label}</dt>
              <dd>{value}</dd>
            </div>
          ))}
        </dl>
      </div>

      <div className={styles.cover}>
        <Cover project={project} />
      </div>

      {sections.map(({ title, body }) => (
        <section key={title} className={styles.section}>
          <h2>{title}</h2>
          <p>{body}</p>
        </section>
      ))}

      <Link href={ROUTE.project(next.slug)} className={styles.next}>
        <span className={styles.nextLabel}>{PROJECT_PAGE.next}</span>
        <span className={styles.nextTitle}>{next.title}</span>
      </Link>
    </article>
  );
}
