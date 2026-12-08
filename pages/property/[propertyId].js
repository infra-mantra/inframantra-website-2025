import React, { useState, useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import { useRouter } from "next/router";
import dynamic from "next/dynamic";
// Wrapper MUST server-render. It wraps every section of this page, so ssr:false
// meant the HTML carried no property content at all (0.9 KB of markup, 57
// visible chars) and FCP/LCP could not happen until ~1 MB of JS had downloaded,
// parsed and hydrated. With the default ssr:true the content ships in the first
// response, which is what the skeleton was papering over.
const Wrapper = dynamic(() => import("../../components/shared/Wrapper.jsx"));

import PropertyHeaderImageGallery from "../../components/property-detail/PropertyHeaderImageGallery.jsx";
import PropertyHeader from "../../components/property-detail/PropertyHeaderContent.jsx";
// Videos / Shorts / Reels row. Below the fold, so it is code-split; each card
// is a click-to-play facade, so no YouTube/Instagram script loads up front.
const PropertyMediaGallery = dynamic(
  () => import("../../components/property-detail/PropertyMediaGallery.jsx"),
  { ssr: false }
);
import { getPropertyVideos } from "../../components/property-detail/videoMedia.js";
import PropertySectionNavbar from "../../components/property-detail/NavBar.jsx";
import Amenities from "../../components/property-detail/Amenities.jsx";
import LandMark from "../../components/property-detail/Landmark.jsx";
import Config from "../../components/property-detail/Config.jsx";
import EmiCalculator from "../../components/property-detail/EmiCalculator.jsx";
import useRelatedProperties from "../../components/property-detail/useRelatedProperties.js";
import PropertyAdvisorPanel from "../../components/property-detail/PropertyAdvisorPanel.jsx";
import PropertyBrandStory from "../../components/property-detail/PropertyBrandStory.jsx";
import Developer from "../../components/property-detail/Developer.jsx";
import FaqSection from "../../components/property-detail/Faq.jsx";
import CtaForHome from "../../components/shared/forms/SinglePropertyCta.jsx";
const CustomBackdrop = dynamic(() => import("../../components/shared/Backdrop.jsx"));
const PropertyPageFloatingContact = dynamic(
  () => import("../../components/property-detail/PropertyPageFloatingContact.jsx")
);

const DEFAULT_PROPERTY_FAQS = [
  {
    question: "How can I check the latest price and availability?",
    answer:
      "Use the enquiry form on this page to ask an advisor for current availability and pricing for your preferred unit type.",
  },
  {
    question: "Can I schedule a site visit?",
    answer:
      "Leave your contact details in the enquiry form. When an advisor gets in touch, share your preferred date and ask about visiting times and the meeting point.",
  },
  {
    question: "Where can I get the brochure and floor plans?",
    answer:
      "Ask an advisor for the project brochure and the floor plans for the configurations you are considering.",
  },
  {
    question: "How can I find out about payment plans and booking requirements?",
    answer:
      "Ask an advisor for the current payment schedule, booking amount, and documents required for the unit you are interested in.",
  },
];

const PropertyDetail = ({ allData }) => {
  const router = useRouter();
  const { utm_campaign } = router.query;

  const rightRef = useRef(null);
  // Callback ref (state), not useRef: Wrapper is a dynamic() import, so this
  // div can mount after the page's first effects have already run.
  const [wrapperEl, setWrapperEl] = useState(null);

  const [locoScroll, setLocoScroll] = useState(null);
  const [propertyData, setPropertyData] = useState(allData.propertyData.data);
  const [popForm, setPopForm] = useState(false);
  const propertyFaqs = Array.isArray(propertyData.faqs)
    ? propertyData.faqs.filter(
        (item) =>
          typeof item?.question === "string" &&
          item.question.trim() &&
          typeof item.answer === "string" &&
          item.answer.trim()
      )
    : [];
  const faqs = propertyFaqs.length ? propertyFaqs : DEFAULT_PROPERTY_FAQS;

  // =========================
  // CLOSE HANDLER
  // =========================
  const closeEnquiry = () => setPopForm(false);
  const openEnquiry = () => setPopForm(true);

  // =========================
  // 60% SCROLL POPUP (REFRESH SAFE FINAL FIX)
  // =========================
  useEffect(() => {
    if (typeof window === "undefined") return;

    const alreadyClosed = localStorage.getItem("popFormClosed");
    if (alreadyClosed) return;

    let triggered = false;

    const checkScroll = () => {
      const scrollTop = window.scrollY;
      const windowHeight = window.innerHeight;
      const docHeight = document.documentElement.scrollHeight;

      const scrollPercentage = (scrollTop / (docHeight - windowHeight)) * 100;

      if (scrollPercentage >= 50 && !triggered) {
        triggered = true;
        setPopForm(true);
      }
    };

    const init = () => {
      // wait for full layout + images
      requestAnimationFrame(() => {
        setTimeout(() => {
          checkScroll(); // 👈 handles refresh case
        }, 500);

        window.addEventListener("scroll", checkScroll);
      });
    };

    if (document.readyState === "complete") {
      init();
    } else {
      window.addEventListener("load", init);
    }

    return () => {
      window.removeEventListener("scroll", checkScroll);
      window.removeEventListener("load", init);
    };
  }, []);

  // =========================
  // PROPERTY DATA
  // =========================
  useEffect(() => {
    setPropertyData(allData.propertyData.data);
  }, [allData]);

  // =========================
  // SCROLL REVEAL (desktop)
  // Sections fade up as they enter the viewport. The hiding class (.pp-anim)
  // is only added here, so SSR / no-JS / reduced-motion visitors always see
  // everything. Styles live in styles/propertyDetailDesktop.css.
  // =========================
  useEffect(() => {
    const wrapper = wrapperEl;
    if (!wrapper || typeof IntersectionObserver === "undefined") return;
    const mq = window.matchMedia("(min-width: 769px) and (prefers-reduced-motion: no-preference)");
    if (!mq.matches) return;

    const sections = wrapper.querySelectorAll(".property-left > section");
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.08 }
    );

    // Anything already on screen is shown immediately (no flash on refresh
    // mid-page); only what's below the fold waits for its reveal.
    sections.forEach((section) => {
      if (section.getBoundingClientRect().top < window.innerHeight) {
        section.classList.add("is-visible");
      } else {
        observer.observe(section);
      }
    });
    wrapper.classList.add("pp-anim");

    return () => {
      observer.disconnect();
      wrapper.classList.remove("pp-anim");
      sections.forEach((section) => section.classList.remove("is-visible"));
    };
  }, [wrapperEl, propertyData]);

  // =========================
  // UTM TRACKING
  // =========================
  useEffect(() => {
    if (!router.isReady) return;
    if (typeof window === "undefined") return;

    if (utm_campaign === "KC_Searchad_26May") {
      localStorage.setItem("source", utm_campaign);
    }
  }, [router.isReady, utm_campaign]);

  const schemaInfo = {
    lat: propertyData?.coordinates?.lat,
    lon: propertyData?.coordinates?.lng,
    loc: propertyData?.locality?.name,
    sub: propertyData?.subLocality?.name,
    url: router.asPath || null,
    price: propertyData?.priceInFigure,
    city: propertyData?.city?.name,
    image: propertyData?.imageGallery?.[0]?.url || null,
    Galleryimages: propertyData?.imageGallery,
    name: propertyData?.name,
  };

  const videos = getPropertyVideos(propertyData);
  const related = useRelatedProperties(propertyData);

  return (
    <Wrapper
      title={`${propertyData.metaTitle} | Infra Mantra`}
      description={propertyData.metaDescription}
      keyword={propertyData.metaKeywords}
      image={schemaInfo.image}
      schema={schemaInfo}
      faq={faqs}
      preloadImage={schemaInfo.image}
    >
      <div className="propertyPageWrapper" ref={setWrapperEl}>
        <PropertyHeaderImageGallery
          imageGallery={propertyData.imageGallery}
          propertyData={propertyData}
          projectName={schemaInfo.name}
        />

        {/* Plain div: PropertyHeader renders its own #Overview / #About Project /
            #Highlights sections, and a second #Highlights here made the tab bar
            scroll to (and highlight) the wrong place. */}
        <div className="property-header-block">
          <PropertyHeader propertyData={propertyData} name={schemaInfo.name} onEnquire={openEnquiry} />
        </div>

        <PropertySectionNavbar locoScroll={locoScroll} />

        <div className="property-page">
          <div className="property-left">
            <section className="property-brand-story"><PropertyBrandStory name={propertyData.name} city={schemaInfo.city} /></section>
            <section id="Amenities">
              <Amenities propertyData={propertyData} />
            </section>

            <section id="Locality">
              <LandMark
                propertyInfo={schemaInfo}
                propertyData={propertyData}
                name={propertyData.name}
              />
            </section>

            <section id="EMI Calculator">
              <EmiCalculator price={propertyData?.priceInFigure} name={propertyData.name} />
            </section>

            <section id="FAQ's">
              <FaqSection faqs={faqs} name={schemaInfo.name} onEnquire={openEnquiry} />
            </section>
          </div>

          <div className="property-right" ref={rightRef}>
            <div className="property-sidebar-content">
              {videos.length > 0 && (
                <section id="Videos" className="property-sidebar-videos">
                  <PropertyMediaGallery videos={videos} projectName={propertyData.name} />
                </section>
              )}
              <section id="Plan & Pricing" className="property-sidebar-plans">
                <Config floorPlan={propertyData.floorPlan} pdf={propertyData?.brochure?.[0]} name={propertyData.name} />
              </section>
              <section id="About Developer" className="property-sidebar-developer">
                <Developer propertyData={propertyData} />
              </section>
              <div className="property-sidebar-form">
                <CtaForHome name={schemaInfo.name} id="propertyIndividualRightForm" showEnquiryArtwork />
              </div>
              <div className="property-sidebar-related"><PropertyAdvisorPanel property={propertyData} properties={related.properties} city={schemaInfo.city} /></div>
            </div>
          </div>
        </div>

        {popForm && typeof document !== "undefined" &&
          createPortal(
            <CustomBackdrop open onClose={closeEnquiry}>
              <PropertyPageFloatingContact
                name={schemaInfo.name}
                onClose={closeEnquiry}
              />
            </CustomBackdrop>,
            document.body
          )}
      </div>
    </Wrapper>
  );
};

// Nothing is prerendered at build time. This route sets a short `revalidate`,
// so any page built during `next build` is stale within seconds and gets
// regenerated on demand anyway — prerendering all ~113 of them (plus the slug-list
// fetches) only made the build slower without changing steady-state behaviour.
// `fallback: "blocking"` means the first request for a slug renders on the server
// and is cached from then on, which is what happened after the revalidate window
// regardless.
export async function getStaticPaths() {
  return { paths: [], fallback: "blocking" };
}

export async function getStaticProps({ params }) {
  const res = await fetch(`${process.env.apiUrl1}/property/slug/${params.propertyId}`);
  const data = await res.json();

  return {
    props: {
      allData: { propertyData: data },
    },
    revalidate: 10,
  };
}

export default PropertyDetail;
