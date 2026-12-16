import { pageMetadata } from "@/lib/site";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { Navigation, WorkGrid, Footer } from "../components/Portfolio";
export const metadata = pageMetadata(
  "/projects/",
  "Software Projects | Mudathir Tijani",
  "Explore mobile apps, AI integrations, web platforms and websites built by Mudathir Tijani.",
  "/projects/firstmove.jpg",
);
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
              Project <span className="serif-word">archive.</span>
            </h1>
          </div>
          <p>
            Websites, applications, and connected systems.
            <br />
            Filter by the kind of work you’re interested in.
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
