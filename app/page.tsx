import Portfolio from "./components/Portfolio";
import { description, github, linkedin, name, pageMetadata, role, siteUrl } from "@/lib/site";

export const metadata = pageMetadata("/", `${name} | ${role}`, description, "/assets/portfolio-preview.jpg");

const profile = {
  "@context": "https://schema.org",
  "@type": "ProfilePage",
  url: `${siteUrl}/`,
  mainEntity: {
    "@type": "Person",
    "@id": `${siteUrl}/#mudathir`,
    name,
    url: `${siteUrl}/`,
    jobTitle: role,
    sameAs: [github, linkedin],
  },
};

export default function Home() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(profile) }} />
      <Portfolio />
    </>
  );
}
