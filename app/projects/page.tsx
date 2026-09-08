import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { Navigation, WorkGrid, Footer } from "../components/Portfolio";
export const metadata: Metadata = {
  title: "Projects — Mudathir Tijani",
  description:
    "Selected AI integrations, full-stack applications, and business websites by Mudathir Tijani.",
};
export default function ProjectsPage() {
  return (
    <div id="top">
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <Navigation archive />
      <main id="main" className="section-wrap archive">
        <Link className="text-link" href="/">
          <ArrowLeft size={16} /> Back to home
        </Link>
        <div className="section-heading">
          <div>
            <p className="eyebrow">THE PROJECT ARCHIVE</p>
            <h1>
              Built with <span className="serif-word">purpose.</span>
            </h1>
          </div>
          <p>
            Websites, applications, and connected systems.
            <br />
            Explore the work behind the words.
          </p>
        </div>
        <WorkGrid archive />
        <div className="work-bottom">
          <span>Code, experiments, and more.</span>
          <a
            className="button button-outline"
            href="https://github.com/Tijany25"
            target="_blank"
            rel="noopener noreferrer"
          >
            Explore GitHub <ArrowUpRight size={16} />
          </a>
        </div>
      </main>
      <Footer />
    </div>
  );
}
