import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { Footer, Navigation } from "../../components/Portfolio";
import { basePath, pageMetadata } from "@/lib/site";
import { caseStudies } from "@/lib/work";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return caseStudies.map(({ slug }) => ({ slug }));
}

async function getStudy(params: Props["params"]) {
  const { slug } = await params;
  const study = caseStudies.find((item) => item.slug === slug);
  if (!study) notFound();
  return study;
}

export async function generateMetadata({ params }: Props) {
  const study = await getStudy(params);
  return pageMetadata(
    `/projects/${study.slug}/`,
    `${study.project.title} | Mudathir Tijani`,
    study.summary,
    `/projects/${study.image}.jpg`,
  );
}

export default async function ProjectPage({ params }: Props) {
  const study = await getStudy(params);

  return (
    <div id="top">
      <a href="#main" className="skip-link">Skip to content</a>
      <Navigation archive />
      <main id="main" className="section-wrap archive case-page">
        <Link className="text-link" href="/projects/"><ArrowLeft size={17} /> Project archive</Link>
        <header className="page-heading">
          <p className="eyebrow">{study.context}</p>
          <h1>{study.project.title}</h1>
          <p>{study.summary}</p>
        </header>
        <div className="case-visual">
          <Image src={`${basePath}/projects/${study.image}.jpg`} alt={study.alt} width={study.width} height={study.height} preload />
        </div>
        <section className="case-details">
          <div>
            <h2>My contribution</h2>
            <p>{study.contribution}</p>
          </div>
          <div>
            <h2>Tools</h2>
            <p>{study.stack.join(", ")}</p>
            <a className="text-link" href={study.project.url}>Visit {study.project.title} <ArrowUpRight size={17} /></a>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
