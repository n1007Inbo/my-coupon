import React from "react";
import { Metadata } from "next";
import { headers } from "next/headers";
import BlogClient from "./BlogClient";
import { BLOGS_DATABASE } from "../../../lib/blogs";

interface BlogPageProps {
  params: Promise<{
    slug: string;
  }>;
}

async function getCanonicalUrl(slug: string): Promise<string> {
  try {
    const h = await headers();
    const host = (h.get("host") || "www.promoregistry.com").split(":")[0].toLowerCase();
    if (host.endsWith(".promoregistry.com") && host !== "www.promoregistry.com") {
      return `https://${host}/`;
    }
  } catch {}
  return `https://www.promoregistry.com/blog/${slug}`;
}

export async function generateMetadata({ params }: BlogPageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = BLOGS_DATABASE[slug];

  if (!post) {
    return {
      title: "Article Not Found | PromoRegistry",
      description: "We could not find the blog article you are looking for.",
    };
  }

  const canonicalUrl = await getCanonicalUrl(slug);
  const cleanTitle = post.title.length > 60 ? post.title.slice(0, 57) + "..." : post.title;
  const banner = post.bannerImage.startsWith("http")
    ? post.bannerImage
    : `https://www.promoregistry.com${post.bannerImage}`;

  return {
    title: `${cleanTitle} | PromoRegistry`,
    description: post.description,
    alternates: {
      canonical: canonicalUrl,
    },
    robots: {
      index: true,
      follow: true,
    },
    openGraph: {
      title: `${post.title} | PromoRegistry`,
      description: post.description,
      url: canonicalUrl,
      siteName: "PromoRegistry",
      type: "article",
      locale: "en_US",
      images: [
        {
          url: banner,
          width: 1200,
          height: 630,
          alt: post.title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: `${post.title} | PromoRegistry`,
      description: post.description,
      images: [banner],
    },
  };
}

export async function generateStaticParams() {
  return Object.keys(BLOGS_DATABASE).map((slug) => ({
    slug,
  }));
}

export default async function BlogPage({ params }: BlogPageProps) {
  const { slug } = await params;
  const post = BLOGS_DATABASE[slug];

  if (!post) {
    return (
      <div style={{ textAlign: "center", padding: "100px 24px", maxWidth: "600px", margin: "0 auto" }}>
        <h1 style={{ fontSize: "2rem", marginBottom: "16px" }}>Article Not Found</h1>
        <p style={{ color: "#64748b", marginBottom: "24px" }}>
          We could not find the blog article you are looking for. It may have been moved or renamed.
        </p>
        <a 
          href="/" 
          style={{
            backgroundColor: "#0284c7",
            color: "#ffffff",
            padding: "12px 24px",
            borderRadius: "8px",
            fontWeight: 600,
            textDecoration: "none"
          }}
        >
          Go Back Home
        </a>
      </div>
    );
  }

  const canonicalUrl = await getCanonicalUrl(slug);
  const topProd = post.products?.[0];
  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.title,
    description: post.description,
    image: post.bannerImage.startsWith("http") ? post.bannerImage : `https://www.promoregistry.com${post.bannerImage}`,
    datePublished: post.publishDate,
    dateModified: "December 3, 2026",
    mainEntityOfPage: canonicalUrl,
    author: {
      "@type": "Person",
      name: post.authorName || "Richard Wade",
    },
    publisher: {
      "@type": "Organization",
      name: "PromoRegistry",
    },
  };

  const productSchema = topProd
    ? {
        "@context": "https://schema.org",
        "@type": "Product",
        name: topProd.name,
        brand: { "@type": "Brand", name: topProd.brand },
        image: topProd.imageUrl,
        description: topProd.description,
        aggregateRating: {
          "@type": "AggregateRating",
          ratingValue: String(topProd.rating || 4.9),
          bestRating: "5",
          worstRating: "1",
          ratingCount: String(topProd.reviewsCount || 250),
        },
      }
    : null;

  const faqSchema =
    post.faqs && post.faqs.length > 0
      ? {
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: post.faqs.map((f) => ({
            "@type": "Question",
            name: f.question,
            acceptedAnswer: { "@type": "Answer", text: f.answer },
          })),
        }
      : null;

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }} />
      {productSchema && (
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(productSchema) }} />
      )}
      {faqSchema && (
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      )}
      <BlogClient post={post} />
    </>
  );
}
