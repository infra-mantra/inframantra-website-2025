import React, { useState, useEffect } from "react";
import Wrapper from "../components/shared/Wrapper.jsx";
import dynamic from "next/dynamic";
import MainBanner1 from "../components/home/MainBanner.jsx";
import LazyOnVisible from "../components/shared/LazyOnVisible.jsx";
import useScrollReveal from "../components/shared/useScrollReveal.js";
import compactStyles from "./home-compact.module.css";
import { fetchHomeVideos } from "../components/lib/homeVideos.js";
import {
  PremiumSkeleton,
  BlogsSkeleton,
  StatsSkeleton,
  GallerySkeleton,
  ReviewsSkeleton,
  CtaSkeleton,
} from "../components/home/HomeSkeletons.jsx";

// Premium Picks (Swiper + a large subtree) is deferred with ssr:false to keep it
// off the initial hydration path (TBT win). It renders client-side; while its
// chunk loads we show a skeleton in the reserved space (no layout shift).
const PremiumPropertyMainComponent = dynamic(
  () => import("../components/home/premium-picks/PremiumPropertyMainComponent.jsx"),
  {
    ssr: false,
    loading: () => <PremiumSkeleton />,
  }
);

// Below-the-fold sections: code-split AND deferred (ssr:false). They are wrapped
// in <LazyOnVisible> in the render tree, so their chunks download + hydrate only
// when the user scrolls near them — keeping this JS off the initial load, which
// is where Total Blocking Time (the biggest mobile-score factor) is won.
// ssr:false keeps each section's JS off the initial load. `loading` shows the
// section's skeleton while its chunk downloads, so there is no blank flash once
// the section scrolls into view (the LazyOnVisible placeholder covers the phase
// before that). The skeletons are already imported above — no extra page weight.
const StatisticalInsightsSection = dynamic(
  () => import("../components/home/stats/StaticalInsight.jsx"),
  { ssr: false, loading: () => <StatsSkeleton /> }
);
const ImageGallerySection = dynamic(() => import("../components/shared/ImageGallerySection.jsx"), {
  ssr: false,
  loading: () => <GallerySkeleton />,
});
const ReviewsWall = dynamic(() => import("../components/home/reviews/ReviewsWall.jsx"), {
  ssr: false,
  loading: () => <ReviewsSkeleton />,
});
const BlogsMedia = dynamic(() => import("../components/blog/BlogsMedia.jsx"), {
  ssr: false,
  loading: () => <BlogsSkeleton />,
});



const CtaForHome = dynamic(() => import("../components/shared/forms/CtaForHome.jsx"), {
  ssr: false,
  loading: () => <CtaSkeleton />,
});

function Home({ allData, videos }) {
  // Fade/rise sections in as they scroll into view (see useScrollReveal.js).
  useScrollReveal();

  // Perf: Premium Picks is a ~4000px client-only block (Swiper, location lookup,
  // several fetches). Mounting it during hydration was the single largest chunk of
  // main-thread work on load (mobile TBT / LCP render delay). Its space is already
  // reserved by .premiumReserve and the skeleton shows meanwhile, so we mount it on
  // the first user interaction, or once the browser is idle after `load` —
  // whichever comes first. No layout shift, no visible design change.
  const [premiumReady, setPremiumReady] = useState(false);
  useEffect(() => {
    let idleId;
    let timer;
    const events = ["scroll", "pointerdown", "keydown", "touchstart"];
    const mount = () => setPremiumReady(true);
    const onIdle = () => {
      if (window.requestIdleCallback) idleId = window.requestIdleCallback(mount, { timeout: 4000 });
      else timer = setTimeout(mount, 1500);
    };
    events.forEach((e) => window.addEventListener(e, mount, { passive: true, once: true }));
    if (document.readyState === "complete") onIdle();
    else window.addEventListener("load", onIdle, { once: true });
    return () => {
      events.forEach((e) => window.removeEventListener(e, mount));
      window.removeEventListener("load", onIdle);
      if (idleId && window.cancelIdleCallback) window.cancelIdleCallback(idleId);
      clearTimeout(timer);
    };
  }, []);

  const [selectedItems, setSelectedItems] = useState([]);

  // Function to save selectedItems to localStorage
  const loadSelectedItemsFromLocalStorage = () => {
    try {
      const selectedItemsJSON = localStorage.getItem("selectedItems");
      return selectedItemsJSON ? JSON.parse(selectedItemsJSON) : [];
    } catch (error) {
      console.error("Error loading selected items from localStorage:", error);
      return [];
    }
  };

  useEffect(() => {
    // Load selectedItems from localStorage when the component mounts
    setSelectedItems(loadSelectedItemsFromLocalStorage());
  }, []); // Empty dependency array means this effect runs once, like componentDidMount


  return (
    <Wrapper
      title={"INFRAMANTRA - Making Realty A Reality For You"}
      description={
        "INFRAMANTRA is a real estate proptech advisory firm that helps to Build Value on Residential and Commercial properties. We work with the top Builders in Gurgaon, Pune, and Noida."
      }
      keyword={
        "InfraMantra, Residential Properties, Commercial Properties,  Apartments, Flats, Buy flat in gurgaon, buy property in gurgaon,gurgaon property prices, Apartments for sale in gurugram, buy apartment in gurgaon, buy Properties in gurgaon, real estate in gurgaon, best property to buy in gurgaon, noida   apartment for sale, Pune property prices, buy property noida, buy residential property in pune, Property for purchase in gurugram"
      }
      selectedItem={selectedItems}
    >
      <div className={compactStyles.compactHome}>
      {/* No <link rel="preload"> for the hero.

          It looked free but wasn't: Next's Head manager creates the <link> and sets
          imagesrcset BEFORE media, so the browser starts fetching before the media
          gate applies. On a desktop window that downloaded the *mobile* hero, which
          nothing then used — Chrome logs "preloaded using link preload but not used"
          once per re-render.

          Nothing is lost by dropping it. The hero lives in a server-rendered
          <picture> with fetchpriority="high" and loading="eager", so the preload
          scanner finds it in the same first pass it would have found the link tag —
          measured as the 3rd request on the page, High priority, starting the
          instant the document finishes. Lighthouse's lcp-discovery checks all pass
          without it. A preload only earns its place for images discovered late (CSS
          backgrounds, JS-inserted); this one is in the initial HTML. */}
      <MainBanner1 />
      <div className={premiumReady ? undefined : "premiumReserve"}>
        {premiumReady ? (
          <PremiumPropertyMainComponent shorts={videos.shorts} />
        ) : (
          <PremiumSkeleton />
        )}
      </div>
      {/* Tighter rootMargin, same reason as the ServiceSection wrapper: at first
          paint the premiumReserve above is only 578px tall, so this sits ~1100px
          down and a 600px margin fired it immediately — putting its 43 KB WP fetch
          on the wire at High priority, directly against the LCP hero. The sections
          below keep the 600px default; they already sit far enough down. */}
      {/* minHeight = each section's real height [phone, tablet, desktop], measured with
          puppeteer at 390 / 820 / 1440px, so the swap from skeleton is shift-free. */}
      <LazyOnVisible minHeight={[405, 426, 472]} rootMargin="200px" placeholder={<BlogsSkeleton />}>
        <BlogsMedia />
      </LazyOnVisible>
      <LazyOnVisible minHeight={[153, 126, 118]} placeholder={<StatsSkeleton />}>
        <StatisticalInsightsSection />
      </LazyOnVisible>
      <LazyOnVisible minHeight={[640, 680, 560]} placeholder={<GallerySkeleton />}>
        <ImageGallerySection cultureVideos={videos.culture} ambassadorVideos={videos.ambassador} />
      </LazyOnVisible>
      <LazyOnVisible minHeight={[935, 1012, 660]} placeholder={<ReviewsSkeleton />}>
        <ReviewsWall current={allData.testimonial} videos={videos.testimonials} />
      </LazyOnVisible>
      <LazyOnVisible minHeight={[1340, 779, 852]} placeholder={<CtaSkeleton />}>
        <CtaForHome name="Form Submitted from Home page" showMapOnMobile />
      </LazyOnVisible>
      </div>
    </Wrapper>
  );
}

export async function getStaticProps() {
  const fetchTestimonials = async () => {
    try {
      const response = await fetch(`${process.env.apiUrl}/home?city=635b68b7c6c1fe18701d3020`, {
        signal: AbortSignal.timeout(5000),
      });
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      const data = await response.json();
      return (data.result?.testimonials || []).map((t) => ({
        id: t._id,
        name: t.name,
        description: t.description,
        designation: t.designation,
        ...(t.youtube && { youtube: t.youtube }),
      }));
    } catch (error) {
      console.warn("[home] testimonials unavailable:", error.message);
      return null;
    }
  };
  const [testimonials, videos] = await Promise.all([fetchTestimonials(), fetchHomeVideos()]);
  const testimonial = testimonials || [];
  const allData = { testimonial };
  return {
    props: {
      allData,
      videos,
    },
    // Was 10 seconds, which meant the page fell out of cache six times a minute.
    // Vercel answered STALE on 3 of 4 sampled requests, and every one of those
    // kicked off a regeneration that re-ran the call below — an API that takes
    // 1.28 s and returns 488 KB, for the two fields this page actually keeps
    // (banner meta and testimonials). Neither changes minute to minute.
    // 30 minutes keeps almost every request on a warm edge cache; lower it if
    // marketing needs banner changes to appear faster.
    revalidate: testimonials === null ? 60 : 1800,
  };
}

export default Home;
