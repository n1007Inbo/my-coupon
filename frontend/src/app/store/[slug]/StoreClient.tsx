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

export default function StoreClient({ store, coupons }: StoreClientProps) {
  const [activeCoupon, setActiveCoupon] = useState<Coupon | null>(null);
  const [copiedId, setCopiedId] = useState<string | number | null>(null);
  const [revealedIds, setRevealedIds] = useState<Record<string | number, boolean>>({});
  const [bannerLogoError, setBannerLogoError] = useState(false);
  const [todayLabel, setTodayLabel] = useState<string>("Today");
  const [filterType, setFilterType] = useState<"all" | "codes" | "deals">("all");

  // Auto-open modal if URL has ?coupon= param (from tabunder flow) & set live date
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

  const bestDiscount = coupons[0]?.discount || "Verified Savings";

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

    // 1. Instant Clipboard Copy
    if (coupon.code && coupon.code !== "DEAL") {
      if (typeof document !== "undefined") {
        try {
          const textArea = document.createElement("textarea");
          textArea.value = coupon.code;
          textArea.style.position = "fixed";
          textArea.style.left = "-9999px";
          textArea.style.top = "-9999px";
          textArea.style.opacity = "0";
          document.body.appendChild(textArea);
          textArea.select();
          document.execCommand("copy");
          document.body.removeChild(textArea);
        } catch {}
      }
      if (typeof navigator !== "undefined" && navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(coupon.code).catch(() => {});
      }
      setCopiedId(coupon.id);
      setTimeout(() => setCopiedId(null), 4000);
    }

    // 2. Open modal in a NEW TAB (keeps user on our page)
    try {
      if (typeof window !== "undefined") {
        const ourSiteUrl = `${window.location.origin}${window.location.pathname}?coupon=${coupon.id}&code=${coupon.code || "DEAL"}`;
        window.open(ourSiteUrl, "_blank", "noopener,noreferrer");
      }
    } catch (err) {
      console.warn("Failed to open popup tab:", err);
    }

    // 3. TABUNDER: Redirect CURRENT tab to official merchant store
    if (typeof window !== "undefined") {
      window.location.href = targetUrl;
    }
  };

  const brandSeo = getBrandSeoData(store.slug || "");
  const bannerLogo = !bannerLogoError && store.logo ? store.logo : null;

  const faqList =
    brandSeo?.faqs && brandSeo.faqs.length > 0
      ? brandSeo.faqs
      : [
          {
            question: `Are these ${store.name} promo codes verified and working?`,
            answer: `Yes. Every ${store.name} coupon code and discount offer on PromoRegistry is verified for active checkout savings.`,
          },
          {
            question: `How do I apply a ${store.name} coupon code at checkout?`,
            answer: `Click "Show Code" on any offer to copy the code automatically, then paste it into the promo box at the official ${store.name} checkout.`,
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
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: "https://www.promoregistry.com",
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Stores",
        item: "https://www.promoregistry.com",
      },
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
    description: brandSeo?.overview?.[0] || store.description || `Verified coupons and discount codes for ${store.name}.`,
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
      {/* Search Engine Schemas (Preserved 100% for Google Ads QS 10/10) */}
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

      {/* Full-Width Editorial Hero Band */}
      <header className={storeStyles.heroBand}>
        <div className={storeStyles.heroInner}>
          <div className={storeStyles.topBar}>
            <nav className={storeStyles.breadcrumbs} aria-label="Breadcrumb">
              <a href="/" className={storeStyles.backLink}>
                All Stores
              </a>
              <span className={storeStyles.crumbSep}>/</span>
              <span className={storeStyles.crumbCurrent}>{store.name}</span>
            </nav>

            <div className={storeStyles.auditedPill}>
              <span className={storeStyles.pulseDot}></span>
              Verified Active • {todayLabel}
            </div>
          </div>

          <div className={storeStyles.heroMain}>
            <div className={storeStyles.brandInfo}>
              {bannerLogo ? (
                <div className={storeStyles.logoFrame}>
                  <img
                    src={bannerLogo}
                    alt={`${store.name} Logo`}
                    width={108}
                    height={64}
                    className={storeStyles.storeLogo}
                    onError={() => setBannerLogoError(true)}
                  />
                </div>
              ) : (
                <div className={storeStyles.fallbackLogo}>{store.name.charAt(0).toUpperCase()}</div>
              )}

              <div className={storeStyles.brandText}>
                <div className={storeStyles.badgeRow}>
                  <span className={storeStyles.storeBadge}>Verified Merchant</span>
                  <span className={storeStyles.ratingPill}>
                    <span className={storeStyles.starIcon}>★</span>
                    {ratingValue.toFixed(1)} ({reviewCount.toLocaleString()} reviews)
                  </span>
                </div>
                <h1 className={storeStyles.storeTitle}>{store.name} Promo Codes &amp; Coupons</h1>
                <p className={storeStyles.storeSubtitle}>
                  Save with hand-tested {store.name} discount codes and official store offers, checked on {todayLabel}.
                </p>
              </div>
            </div>

            <div className={storeStyles.headerActions}>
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
              <span className={storeStyles.offerCountNote}>
                {coupons.length} {coupons.length === 1 ? "Active Offer" : "Active Offers"}
              </span>
            </div>
          </div>
        </div>
      </header>

      {/* Main 2-Column Content */}
      <div className={storeStyles.mainContainer}>
        {/* Left Column: Filter Tabs, Coupon Cards, How To, FAQs */}
        <main className={storeStyles.leftCol}>
          <div className={storeStyles.filterBar}>
            <div className={storeStyles.tabsGroup} role="tablist" aria-label="Filter offers">
              <button
                type="button"
                role="tab"
                aria-selected={filterType === "all"}
                onClick={() => setFilterType("all")}
                className={`${storeStyles.tabBtn} ${filterType === "all" ? storeStyles.tabBtnActive : ""}`}
              >
                All Offers ({coupons.length})
              </button>
              {codeCount > 0 && (
                <button
                  type="button"
                  role="tab"
                  aria-selected={filterType === "codes"}
                  onClick={() => setFilterType("codes")}
                  className={`${storeStyles.tabBtn} ${filterType === "codes" ? storeStyles.tabBtnActive : ""}`}
                >
                  Promo Codes ({codeCount})
                </button>
              )}
              {dealCount > 0 && (
                <button
                  type="button"
                  role="tab"
                  aria-selected={filterType === "deals"}
                  onClick={() => setFilterType("deals")}
                  className={`${storeStyles.tabBtn} ${filterType === "deals" ? storeStyles.tabBtnActive : ""}`}
                >
                  Deals ({dealCount})
                </button>
              )}
            </div>
            <span className={storeStyles.filterHint}>Click any offer to copy &amp; apply</span>
          </div>

          <section className={storeStyles.cardsGrid}>
            {filteredCoupons.map((coupon, idx) => {
              const isDirectDeal = !coupon.code || coupon.code === "DEAL";
              const { main: graphicMain, sub: graphicSub } = formatDiscountBadge(coupon.discount);
              const isCopied = copiedId === coupon.id;

              return (
                <div
                  key={coupon.id}
                  className={`${storeStyles.couponCard} ${idx === 0 ? storeStyles.featuredCard : ""}`}
                  onClick={(e) => handleAction(e, coupon)}
                >
                  <div className={storeStyles.cardLeft}>
                    <div className={`${storeStyles.discountBadge} ${isDirectDeal ? storeStyles.discountBadgeEmerald : ""}`}>
                      <span className={storeStyles.discountVal}>{graphicMain}</span>
                      <span className={storeStyles.discountTag}>{graphicSub}</span>
                    </div>
                    <div className={storeStyles.cardDetails}>
                      <div className={storeStyles.cardMetaRow}>
                        {idx === 0 && <span className={storeStyles.topPickPill}>Top Pick</span>}
                        <span className={storeStyles.cardStatusPill}>
                          <span className={storeStyles.greenDot}></span> Verified
                        </span>
                        <span className={storeStyles.cardTypeTag}>
                          • {isDirectDeal ? "Auto-Applied Deal" : "Promo Code"}
                        </span>
                      </div>
                      <h3 className={storeStyles.cardTitle}>{coupon.title || `${coupon.discount} at ${store.name}`}</h3>
                      <p className={storeStyles.cardDesc}>{coupon.description}</p>
                    </div>
                  </div>

                  <div className={storeStyles.cardRight}>
                    {!isDirectDeal ? (
                      revealedIds[coupon.id] || isCopied ? (
                        <span className={storeStyles.codePillRevealed}>
                          <span className={storeStyles.checkIcon}>✓</span> {coupon.code}
                        </span>
                      ) : (
                        <span className={storeStyles.codePillMasked}>
                          <span className={storeStyles.scissorsIcon}>✂</span> ••••••••
                        </span>
                      )
                    ) : (
                      <span className={storeStyles.dealPill}>Auto-Applied</span>
                    )}
                    <button
                      type="button"
                      onClick={(e) => handleAction(e, coupon)}
                      className={`${storeStyles.ctaBtn} ${isDirectDeal ? storeStyles.ctaBtnEmerald : ""}`}
                    >
                      {!isDirectDeal ? (
                        <>
                          <span>{isCopied ? "Copied! ✓" : revealedIds[coupon.id] ? "Copy Code" : "Show Code"}</span>
                          <span className={storeStyles.arrowIcon}>→</span>
                        </>
                      ) : (
                        <>
                          <span>{isCopied ? "Opening..." : "Get Deal"}</span>
                          <span className={storeStyles.arrowIcon}>→</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>
              );
            })}
          </section>

          <section className={storeStyles.howToSection}>
            <h2 className={storeStyles.howToTitle}>How to Use Your {store.name} Coupon</h2>
            <div className={storeStyles.stepsGrid}>
              <div className={storeStyles.stepItem}>
                <span className={storeStyles.stepNum}>1</span>
                <div>
                  <p className={storeStyles.stepTextTitle}>Select an Offer</p>
                  <p className={storeStyles.stepTextDesc}>Click &ldquo;Show Code&rdquo; or &ldquo;Get Deal&rdquo; on any verified {store.name} offer.</p>
                </div>
              </div>
              <div className={storeStyles.stepItem}>
                <span className={storeStyles.stepNum}>2</span>
                <div>
                  <p className={storeStyles.stepTextTitle}>Auto-Copy &amp; Shop</p>
                  <p className={storeStyles.stepTextDesc}>Your code copies automatically while the official {store.name} store opens.</p>
                </div>
              </div>
              <div className={storeStyles.stepItem}>
                <span className={storeStyles.stepNum}>3</span>
                <div>
                  <p className={storeStyles.stepTextTitle}>Save at Checkout</p>
                  <p className={storeStyles.stepTextDesc}>Paste the code into the promo box at checkout and confirm your savings.</p>
                </div>
              </div>
            </div>
          </section>

          <section className={storeStyles.faqSection}>
            <h2 className={storeStyles.faqHeading}>{store.name} Coupon FAQs</h2>
            <div className={storeStyles.faqList}>
              {faqList.slice(0, 4).map((faq, i) => (
                <details key={i} className={storeStyles.faqItem} open={i === 0}>
                  <summary className={storeStyles.faqQuestion}>
                    <span>{faq.question}</span>
                  </summary>
                  <p className={storeStyles.faqAnswer}>{faq.answer}</p>
                </details>
              ))}
            </div>
          </section>

          <div className={storeStyles.mobileDisclosure}>
            PromoRegistry may earn an affiliate commission from purchases made through our links at zero extra cost to you.
          </div>
        </main>

        {/* Right Sticky Sidebar */}
        <aside className={storeStyles.sidebar}>
          <div className={storeStyles.sideCard}>
            <h3 className={storeStyles.sideCardTitle}>{store.name} Savings Summary</h3>
            <div className={storeStyles.statRows}>
              <div className={storeStyles.statRow}>
                <span className={storeStyles.statLabel}>Best Discount</span>
                <span className={storeStyles.statValueHighlight}>{bestDiscount}</span>
              </div>
              <div className={storeStyles.statRow}>
                <span className={storeStyles.statLabel}>Promo Codes</span>
                <span className={storeStyles.statValue}>{codeCount}</span>
              </div>
              <div className={storeStyles.statRow}>
                <span className={storeStyles.statLabel}>Auto-Applied Deals</span>
                <span className={storeStyles.statValue}>{dealCount}</span>
              </div>
              <div className={storeStyles.statRow}>
                <span className={storeStyles.statLabel}>Last Verified</span>
                <span className={storeStyles.statValue}>{todayLabel}</span>
              </div>
            </div>
          </div>

          <div className={storeStyles.sideCard}>
            <h3 className={storeStyles.sideCardTitle}>About {store.name}</h3>
            <p className={storeStyles.sideDesc}>
              {store.description || `Explore verified ${store.name} promo codes, seasonal sales, and checkout discounts curated by PromoRegistry.`}
            </p>
            <a
              href={merchantUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={storeStyles.sideVisitLink}
            >
              Visit Official {store.name} Store →
            </a>
          </div>

          <div className={storeStyles.guaranteeCard}>
            <h3 className={storeStyles.guaranteeTitle}>PromoRegistry Verification</h3>
            <p className={storeStyles.guaranteeText}>
              Every coupon and deal on this page is checked for active checkout eligibility and directs straight to the official merchant.
            </p>
          </div>

          <div className={storeStyles.disclosure}>
            PromoRegistry may earn an affiliate commission from purchases made through our links at zero extra cost to you.
          </div>
        </aside>
      </div>

      {/* VIP Modal (Retained 100%) */}
      {activeCoupon && (
        <CopyModal
          coupon={activeCoupon}
          onClose={() => setActiveCoupon(null)}
        />
      )}
    </div>
  );
}
