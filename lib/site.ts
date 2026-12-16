export const basePath = "/portfolio";
export const siteUrl = `https://tijany25.github.io${basePath}`;
export const name = "Mudathir Tijani";
export const role = "Full-Stack Software Engineer";
export const email = "tijanimudathir@gmail.com";
export const github = "https://github.com/Tijany25";
export const linkedin = "https://www.linkedin.com/in/mudathirtijani";
export const resume = "https://drive.google.com/file/d/1ZAVYpg2PGMuFnvD6Tv50j-4MiCRhYDG2/view?usp=sharing";
export const description =
  "Mudathir Tijani is a full-stack software engineer building web and mobile products with TypeScript, React, Python, PHP, and Go. Explore work for Cyphagenics, PENCOM, Coronation, and LifeStore.";

export function pageMetadata(path: string, title: string, summary: string, image?: string) {
  const url = `${siteUrl}${path}`;
  const images = image ? [`${siteUrl}${image}`] : undefined;

  return {
    title,
    description: summary,
    alternates: { canonical: url },
    openGraph: { type: "website" as const, title, description: summary, url, siteName: name, images },
    twitter: { card: images ? "summary_large_image" as const : "summary" as const, title, description: summary, images },
  };
}
