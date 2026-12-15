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
    { label: PROJECT_PAGE.platforms, value: project.platforms },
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

      <figure className={styles.cover}>
        <Cover project={project} />
        <figcaption>{PROJECT_PAGE.coverNote}</figcaption>
      </figure>

      <section className={styles.section}>
        <h2>{PROJECT_PAGE.built}</h2>
        <ul className={styles.built}>
          {project.built.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </section>

      <section className={styles.section}>
        <h2>{PROJECT_PAGE.stack}</h2>
        <dl className={styles.stack}>
          {project.stack.map(({ name, use }) => (
            <div key={name}>
              <dt>{name}</dt>
              <dd>{use}</dd>
            </div>
          ))}
        </dl>
      </section>

      <Link href={ROUTE.project(next.slug)} className={styles.next}>
        <span className={styles.nextLabel}>{PROJECT_PAGE.next}</span>
        <span className={styles.nextTitle}>{next.title}</span>
      </Link>
    </article>
  );
}
