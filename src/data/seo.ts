import { SITE } from "./site";
import type { Article } from "./articles";

export function buildOrganizationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: SITE.brand,
    alternateName: SITE.name,
    url: SITE.parentDomain,
    sameAs: [SITE.domain, SITE.contact.telegramUrl],
    foundingDate: String(SITE.foundedYear),
    description: SITE.description,
    contactPoint: {
      "@type": "ContactPoint",
      contactType: "sales",
      email: SITE.contact.email,
      telephone: SITE.contact.phoneDisplay,
      availableLanguage: ["English"],
    },
  };
}

export function buildWebsiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: SITE.name,
    url: SITE.domain,
    description: SITE.description,
    publisher: {
      "@type": "Organization",
      name: SITE.brand,
      url: SITE.parentDomain,
    },
    potentialAction: {
      "@type": "SearchAction",
      target: `${SITE.domain}/blog?q={search_term_string}`,
      "query-input": "required name=search_term_string",
    },
  };
}

export function buildBreadcrumbSchema(
  items: { name: string; url: string }[],
) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: item.name,
      item: item.url.startsWith("http") ? item.url : `${SITE.domain}${item.url}`,
    })),
  };
}

export function buildArticleSchema(article: Article) {
  const url = `${SITE.domain}/blog/${article.slug}`;
  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: article.seoTitle,
    description: article.description,
    image: [`${SITE.domain}${article.coverImage}`],
    datePublished: `${article.publishDate}T00:00:00Z`,
    dateModified: `${article.updatedDate}T00:00:00Z`,
    author: {
      "@type": "Person",
      name: article.author.name,
      jobTitle: article.author.role,
    },
    publisher: {
      "@type": "Organization",
      name: SITE.brand,
      url: SITE.parentDomain,
      logo: {
        "@type": "ImageObject",
        url: `${SITE.domain}/favicon.svg`,
      },
    },
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": url,
    },
    articleSection: article.category,
    keywords: article.tags.join(", "),
  };
}

export function buildFaqSchema(faqs: { question: string; answer: string }[]) {
  if (!faqs.length) return null;
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: f.answer,
      },
    })),
  };
}
