import { CONTACT_LINK, ROUTE, SHARE_IMAGE, SITE_URL } from "@/constants/routes";
import { ABOUT, SITE } from "@/constants/text";

const absolute = (path: string) => new URL(path, SITE_URL).href;

/** Tells search engines who the site is about. Only repeats what the page says. */
const DATA = {
  "@context": "https://schema.org",
  "@type": "ProfilePage",
  url: absolute(ROUTE.home),
  name: SITE.title,
  inLanguage: SITE.language,
  mainEntity: {
    "@type": "Person",
    name: SITE.ownerName,
    jobTitle: SITE.jobTitle,
    description: SITE.description,
    url: absolute(ROUTE.home),
    image: absolute(SHARE_IMAGE.home),
    worksFor: { "@type": "Organization", name: SITE.employer },
    knowsAbout: ABOUT.skills[0].items,
    sameAs: [CONTACT_LINK.github, CONTACT_LINK.linkedin],
  },
};

export function OwnerData() {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(DATA) }} />;
}
