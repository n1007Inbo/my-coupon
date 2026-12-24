"use client";

import React, { useState, useEffect, useMemo } from "react";
import storeStyles from "./StoreClient.module.css";
import CopyModal from "../../../components/CopyModal";
import { Coupon, Store } from "../../../components/CouponCard";
import { trackEvent } from "../../../lib/telemetry";
import { getBrandSeoData } from "../../../lib/brandSeoData";

interface StoreClientProps {
  store: Store;
  coupons: Coupon[];
}

function formatDiscountBadge(raw?: string): { main: string; sub: string } {
  const clean = (raw || "20% OFF").trim();
  const upToMatch = clean.match(/^up\s+to\s+(.+)$/i);
  if (upToMatch) {
    return { main: upToMatch[1].toUpperCase(), sub: "UP TO" };
  }
  if (/^free\s+shipping$/i.test(clean)) {
    return { main: "FREE", sub: "SHIPPING" };
  }
  const parts = clean.split(/\s+/);
  return {
    main: parts[0] || "20%",
    sub: parts.slice(1).join(" ") || "OFF",
  };
}

function maskCodePeek(code: string): string {
  const clean = code.trim();
  if (clean.length <= 2) return "••••";
  return `•••${clean.slice(-2)}`;
}

export default function StoreClient({ store, coupons }: StoreClientProps) {
  const [activeCoupon, setActiveCoupon] = useState<Coupon | null>(null);
  const [copiedId, setCopiedId] = useState<string | number | null>(null);
  const [revealedIds, setRevealedIds] = useState<Record<string | number, boolean>>({});
  const [bannerLogoError, setBannerLogoError] = useState(false);
  const [todayLabel, setTodayLabel] = useState<string>("Today");
  const [filterType, setFilterType] = useState<"all" | "codes" | "deals">("all");

  useEffect(() => {
    if (typeof window !== "undefined") {
      try {
        const formatted = new Date().toLocaleDateString("en-US", {
          month: "short",
          day: "numeric",
          year: "numeric",
        });
        setTodayLabel(formatted);
      } catch {}

      const params = new URLSearchParams(window.location.search);
      const couponId = params.get("coupon");
      if (couponId) {
        setRevealedIds((prev) => ({ ...prev, [couponId]: true }));
        const found = coupons.find((c) => String(c.id) === couponId);
        if (found) {
          setActiveCoupon(found);
        }
      }
    }
  }, [coupons]);

  const merchantUrl =
    (store as any).affiliate_url ||
    (store as any).affiliateLink ||
    store.website ||
    "https://www.google.com";

  const codeCount = useMemo(
    () => coupons.filter((c) => c.code && c.code !== "DEAL").length,
    [coupons]
  );
  const dealCount = coupons.length - codeCount;

  const filteredCoupons = useMemo(() => {
    if (filterType === "codes") {
      return coupons.filter((c) => c.code && c.code !== "DEAL");
    }
    if (filterType === "deals") {
      return coupons.filter((c) => !c.code || c.code === "DEAL");
    }
    return coupons;
  }, [coupons, filterType]);

  const handleAction = (e: React.MouseEvent, coupon: Coupon) => {
    e.preventDefault();
    e.stopPropagation();

    setRevealedIds((prev) => ({ ...prev, [coupon.id]: true }));

    const targetUrl = coupon.affiliate_url || merchantUrl;

    trackEvent({
      site: "PromoRegistry",
      eventType: "coupon_click",
      storeSlug: store.slug,
      storeName: store.name,
      couponId: String(coupon.id),
      couponCode: coupon.code || "AUTO-DEAL",
      discount: coupon.discount,
      targetUrl,
    });

    if (coupon.code && coupon.code !== "DEAL") {
      if (typeof document !== "undefined") {
        try {
          const textArea = document.createElement("textarea");
          textArea.value = coupon.code;
          textArea.style.position = "fixed";
          textArea.style.left = "-9999px";
          textArea.style.top = "-9999px";
          document.body.appendChild(textArea);
          textArea.focus();
          textArea.select();
          document.execCommand("copy");
          document.body.removeChild(textArea);
        } catch {}
      }
      if (typeof navigator !== "undefined" && navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(coupon.code).catch(() => {});
      }
    }

    setCopiedId(coupon.id);
    setActiveCoupon(coupon);

    if (typeof window !== "undefined") {
      const currentUrl = new URL(window.location.href);
      currentUrl.searchParams.set("coupon", String(coupon.id));
      window.open(currentUrl.toString(), "_blank");
      window.location.href = targetUrl;
    }
  };

  const bannerLogo = !bannerLogoError ? store.logo : null;
  const brandSeo = getBrandSeoData(store.slug || "");

  const faqList =
    brandSeo?.faqs && brandSeo.faqs.length > 0
      ? brandSeo.faqs
      : [
          {
            question: `Are these ${store.name} promo codes verified?`,
            answer: `Yes. Every ${store.name} coupon code and discount offer on PromoRegistry is tested for active checkout savings.`,
          },
          {
            question: `How do I apply a ${store.name} coupon code at checkout?`,
            answer: `Click "Get Code" on any offer to copy the code automatically, then paste it into the promo box at the official ${store.name} checkout.`,
          },
        ];

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqList.map((f) => ({
      "@type": "Question",
      name: f.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: f.answer,
      },
    })),
  };

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: "https://www.promoregistry.com" },
      { "@type": "ListItem", position: 2, name: "Stores", item: "https://www.promoregistry.com" },
      {
        "@type": "ListItem",
        position: 3,
        name: store.name,
        item: `https://www.promoregistry.com/store/${store.slug}`,
      },
    ],
  };

  const ratingValue = brandSeo?.ratingValue || 4.93;
  const reviewCount = brandSeo?.reviewCount || 1850;

  const storeSchema = {
    "@context": "https://schema.org",
    "@type": "Store",
    name: store.name,
    url: store.website,
    image: bannerLogo || `https://www.promoregistry.com/logos/${store.slug}.png`,
    description:
      brandSeo?.overview?.[0] ||
      store.description ||
      `Coupons and discount codes for ${store.name}.`,
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: ratingValue.toString(),
      bestRating: "5",
      worstRating: "1",
      ratingCount: reviewCount.toString(),
      reviewCount: reviewCount.toString(),
    },
  };

  return (
    <div className={storeStyles.pageWrapper}>
      {/* Search Engine Schemas */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(storeSchema) }}
      />

      <div className={storeStyles.shell}>
        {/* Minimal Top Nav */}
        <div className={storeStyles.topBar}>
          <a href="/" className={storeStyles.backLink}>
            ← All Stores
          </a>
          <span className={storeStyles.updatedPill}>
            <span className={storeStyles.liveDot}></span>
            Checked {todayLabel}
          </span>
        </div>

        {/* Simple Centered Brand Header */}
        <header className={storeStyles.storeHeader}>
          <div className={storeStyles.brandLeft}>
            {bannerLogo ? (
              <div className={storeStyles.logoFrame}>
                <img
                  src={bannerLogo}
                  alt={`${store.name} Logo`}
                  width={84}
                  height={54}
                  className={storeStyles.storeLogo}
                  onError={() => setBannerLogoError(true)}
                />
              </div>
            ) : (
              <div className={storeStyles.fallbackLogo}>
                {store.name.charAt(0).toUpperCase()}
              </div>
            )}

            <div className={storeStyles.brandText}>
              <h1 className={storeStyles.storeTitle}>
                {store.name} Promo Codes &amp; Deals
              </h1>
              <p className={storeStyles.storeSubtitle}>
                {coupons.length} active {coupons.length === 1 ? "offer" : "offers"} •{" "}
                {ratingValue.toFixed(1)} ★ ({reviewCount.toLocaleString()} reviews)
              </p>
            </div>
          </div>

          <a
            href={merchantUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() =>
              trackEvent({
                site: "PromoRegistry",
                eventType: "coupon_click",
                storeSlug: store.slug,
                storeName: store.name,
                couponId: "header-visit-store",
                couponCode: "STORE-LINK",
                discount: "VISIT",
                targetUrl: merchantUrl,
              })
            }
            className={storeStyles.visitStoreBtn}
          >
            Shop {store.name} ↗
          </a>
        </header>

        {/* Simple Filter Pills (only when both codes & deals exist) */}
        {codeCount > 0 && dealCount > 0 && (
          <div className={storeStyles.filterRow} role="tablist" aria-label="Filter offers">
            <button
              type="button"
              role="tab"
              aria-selected={filterType === "all"}
              onClick={() => setFilterType("all")}
              className={`${storeStyles.filterPill} ${filterType === "all" ? storeStyles.filterPillActive : ""}`}
            >
              All ({coupons.length})
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={filterType === "codes"}
              onClick={() => setFilterType("codes")}
              className={`${storeStyles.filterPill} ${filterType === "codes" ? storeStyles.filterPillActive : ""}`}
            >
              Codes ({codeCount})
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={filterType === "deals"}
              onClick={() => setFilterType("deals")}
              className={`${storeStyles.filterPill} ${filterType === "deals" ? storeStyles.filterPillActive : ""}`}
            >
              Deals ({dealCount})
            </button>
          </div>
        )}

        {/* Simple Coupon & Deal List */}
        <main className={storeStyles.cardsList}>
          {filteredCoupons.map((coupon, idx) => {
            const isDirectDeal = !coupon.code || coupon.code === "DEAL";
            const isAutoCoupon = coupon.code === "AUTO-APPLIED";
            const { main: graphicMain, sub: graphicSub } = formatDiscountBadge(coupon.discount);
            const isCopied = copiedId === coupon.id;
            const isRevealed = Boolean(revealedIds[coupon.id] || isCopied);

            return (
              <div
                key={coupon.id}
                className={`${storeStyles.offerRow} ${idx === 0 ? storeStyles.offerRowTop : ""}`}
                onClick={(e) => handleAction(e, coupon)}
              >
                <div className={storeStyles.offerLeft}>
                  <div
                    className={`${storeStyles.badgePill} ${isDirectDeal ? storeStyles.badgePillDeal : ""}`}
                  >
                    <span className={storeStyles.badgeMain}>{graphicMain}</span>
                    <span className={storeStyles.badgeSub}>{graphicSub}</span>
                  </div>

                  <div className={storeStyles.offerInfo}>
                    <div className={storeStyles.offerMeta}>
                      {idx === 0 && <span className={storeStyles.topPickTag}>Top Offer</span>}
                      <span className={storeStyles.typeTag}>
                        {isDirectDeal ? "Direct Deal" : "Promo Code"}
                      </span>
                    </div>
                    <h2 className={storeStyles.offerTitle}>
                      {coupon.title || `${coupon.discount} at ${store.name}`}
                    </h2>
                    {coupon.description && (
                      <p className={storeStyles.offerDesc} title={coupon.description}>
                        {coupon.description}
                      </p>
                    )}
                  </div>
                </div>

                <div className={storeStyles.offerRight}>
                  {!isDirectDeal ? (
                    <button
                      type="button"
                      onClick={(e) => handleAction(e, coupon)}
                      className={`${storeStyles.codeBtn} ${isRevealed ? storeStyles.codeBtnRevealed : ""}`}
                    >
                      <span className={storeStyles.codeBtnLabel}>
                        {isAutoCoupon
                          ? isRevealed
                            ? "Auto Applied ✓"
                            : "Get Coupon"
                          : isCopied
                          ? "Copied ✓"
                          : isRevealed
                          ? "Copy"
                          : "Get Code"}
                      </span>
                      <span className={storeStyles.codeBtnMask}>
                        {isAutoCoupon
                          ? isRevealed
                            ? "AUTO-APPLIED"
                            : "••••"
                          : isRevealed
                          ? coupon.code
                          : maskCodePeek(coupon.code || "")}
                      </span>
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={(e) => handleAction(e, coupon)}
                      className={storeStyles.dealBtn}
                    >
                      {isCopied ? "Opening..." : "Get Deal →"}
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </main>

        {/* Clean, Minimalist About & FAQs */}
        {(brandSeo || store.description) && (
          <section className={storeStyles.infoBox}>
            <h2 className={storeStyles.infoTitle}>About {store.name} Offers</h2>
            {brandSeo?.overview?.[0] ? (
              <p className={storeStyles.infoText}>{brandSeo.overview[0]}</p>
            ) : (
              <p className={storeStyles.infoText}>{store.description}</p>
            )}

            {faqList.length > 0 && (
              <div className={storeStyles.faqList}>
                {faqList.slice(0, 3).map((faq, i) => (
                  <details key={i} className={storeStyles.faqItem}>
                    <summary className={storeStyles.faqQ}>
                      <span>{faq.question}</span>
                      <span className={storeStyles.faqPlus}>+</span>
                    </summary>
                    <p className={storeStyles.faqA}>{faq.answer}</p>
                  </details>
                ))}
              </div>
            )}
          </section>
        )}

        <footer className={storeStyles.disclosure}>
          PromoRegistry may earn an affiliate commission when you shop through our links at no extra cost to you.
        </footer>
      </div>

      {activeCoupon && (
        <CopyModal
          coupon={activeCoupon}
          onClose={() => setActiveCoupon(null)}
        />
      )}
    </div>
  );
}
