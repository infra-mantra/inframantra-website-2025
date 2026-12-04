import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/router";
import PhoneInput from "react-phone-input-2";
import "react-phone-input-2/lib/style.css";
import { toast } from "react-toastify";

import Ajax1 from "../lib/ajax1.js";
import MapFacade from "../shared/MapFacade.jsx";
import DeveloperShowcase from "../shared/DeveloperShowcase.jsx";
import styles from "./ContactUsPage.module.css";

// Official Brand Banner URLs (Cohesive with About Us & Services)
const BannerImage = "/banner/banner-2000x436.webp";
const MobileBannerImage = "/banner/banner-750x436.webp";

// Proven Track Record Metrics
const STATS_DATA = [
  { value: "3,500+", label: "Happy Homeowners", desc: "Settled in verified luxury homes" },
  { value: "50+", label: "Developer Partners", desc: "Direct tier-1 builder inventory" },
  { value: "₹1,500+ Cr", label: "Transaction Value", desc: "Transparent property advisory" },
  { value: "9+ Years", label: "Market Leadership", desc: "Fiduciary proptech expertise" },
];

// Why Choose Us Pillars (Service Card Architecture)
const WHY_CHOOSE_US_DATA = [
  {
    id: "unbiased-advisory",
    tag: "01 • Transparent Advisory",
    title: "Zero Brokerage & Fiduciary Guidance",
    desc: "We work exclusively in your best interest. Enjoy direct developer pricing, preferential payment schedules, and 100% free consultation on all fresh residential bookings.",
    features: [
      "Zero brokerage fees on direct builder transactions with no hidden charges",
      "Fiduciary advice focused strictly on your lifestyle, budget, and capital safety",
    ],
    img: "/services/ai-consultancy-640.webp",
    alt: "Inframantra Zero Brokerage Property Advisory",
  },
  {
    id: "rera-verified",
    tag: "02 • Due Diligence & Safety",
    title: "100% RERA Registered & Legal Verification",
    desc: "Peace of mind is non-negotiable. Every residential and commercial project in our curated portfolio undergoes legal title checks, land due diligence, and statutory clearance audits.",
    features: [
      "Stringent legal review of builder approvals, master plans, and escrow compliance",
      "Pre-screened inventory ensuring zero risk of disputed or delayed projects",
    ],
    img: "/services/documentation-paperwork-640.webp",
    alt: "Inframantra RERA Verified Property Portfolio",
  },
  {
    id: "dedicated-advisor",
    tag: "03 • Personalized Guidance",
    title: "Dedicated Senior Property Advisor",
    desc: "From your first inquiry to final registry, you work with a senior relationship manager who understands micro-market dynamics, infrastructure trends, and family needs.",
    features: [
      "Personalized property shortlisting tailored to lifestyle and investment criteria",
      "Transparent micro-market intelligence on connectivity, appreciation, and rental yields",
    ],
    img: "/services/developer-coordination-640.webp",
    alt: "Inframantra Dedicated Real Estate Consultant",
  },
  {
    id: "smooth-handover",
    tag: "04 • Move-in Assistance",
    title: "From First Tour to Celebratory Handover",
    desc: "We stand by you throughout your homeownership journey, managing loan sanctions, documentation, pre-delivery snagging, and celebratory move-in ceremony.",
    features: [
      "Fast-track doorstep mortgage approvals with premier banking partners",
      "Rigorous pre-delivery inspection ensuring builder delivery matches contract commitments",
    ],
    img: "/services/key-handover-640.webp",
    alt: "Inframantra Key Handover and Move-in Experience",
  },
];

// Frequently Asked Questions
const FAQ_ITEMS = [
  {
    q: "Do you charge any brokerage or fee on new residential projects?",
    a: "No, absolutely not. InfraMantra provides 100% zero-brokerage advisory on primary residential bookings directly with our authorized developer partners. You receive VIP builder pricing, documentation review, and handover assistance at zero consulting fee.",
  },
  {
    q: "How soon will an InfraMantra property consultant connect with me?",
    a: "Our customer advisory desk operates 7 days a week. Once you submit the contact form, a dedicated senior relationship manager specializing in your chosen micromarket will connect with you within 15 to 30 minutes during business hours.",
  },
  {
    q: "Can I schedule weekend site visits with my family?",
    a: "Yes! We coordinate personalized on-ground property walkthroughs 7 days a week. We provide complimentary doorstep executive transport, locality briefings, and side-by-side comparative audits across top developments in the area.",
  },
  {
    q: "Do you assist with home loans, mortgages, and documentation?",
    a: "Yes, we provide end-to-end support. Our in-house banking desk liaises directly with leading institutions including HDFC Bank, ICICI Bank, SBI, and Kotak Bank for fast-track loan sanctions, BBA verification, and registry coordination.",
  },
  {
    q: "What ongoing support do you offer after property booking?",
    a: "Our relationship continues until long after your booking. We assist with developer payment milestones, statutory tax and TDS filings, pre-delivery snagging inspections, utility handover, and celebratory key handover ceremonies.",
  },
];

export default function ContactUsPage() {
  const router = useRouter();

  // Strict Form Fields: Name, Phone Number, Email
  const [formData, setFormData] = useState({
    name: "",
    phoneNumber: "",
    email: "",
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [activeFaq, setActiveFaq] = useState(null);

  const toggleFaq = (index) => {
    setActiveFaq((prev) => (prev === index ? null : index));
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const scrollToForm = () => {
    const el = document.getElementById("consultation-form");
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
      const nameInput = document.getElementById("contact-name");
      if (nameInput) nameInput.focus();
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.name.trim()) {
      toast.warning("Please enter your full name.");
      return;
    }

    if (!formData.phoneNumber || formData.phoneNumber.length < 8) {
      toast.warning("Please enter a valid phone number.");
      return;
    }

    if (!formData.email.trim()) {
      toast.warning("Please enter your email address.");
      return;
    }

    setIsSubmitting(true);

    const action = {
      method: "POST",
      url: "/enquiry/contact",
      data: {
        name: formData.name.trim(),
        phoneNumber: formData.phoneNumber,
        email: formData.email.trim(),
      },
      token: false,
    };

    try {
      const response = await Ajax1(action);

      if (response && response.data && response.data.status === "success") {
        toast.success("Thank you! Your inquiry has been submitted successfully.");
        setFormData({
          name: "",
          phoneNumber: "",
          email: "",
        });
        router.push("/thank-you");
      } else {
        toast.error("Form submission failed. Please try again.");
      }
    } catch (error) {
      console.error("Error submitting contact form:", error);
      toast.error("Error submitting form. Please call our helpline directly.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className={styles.contactPageWrapper}>
      {/* ================= 1. OFFICIAL BRANDING BANNER ================= */}
      <div className={styles.contactBannerContainer}>
        <picture className={styles.contactBannerImg}>
          <source
            type="image/avif"
            media="(max-width: 767px)"
            srcSet="/banner/banner-750x436.avif"
            width="750"
            height="436"
          />
          <source
            media="(max-width: 767px)"
            srcSet={MobileBannerImage}
            width="750"
            height="436"
          />
          <source
            type="image/avif"
            srcSet="/banner/banner-2000x436.avif"
            width="2000"
            height="436"
          />
          <img
            src={BannerImage}
            alt="Inframantra Real Estate Guidance Banner"
            className={styles.contactBannerImg}
            width="2000"
            height="436"
            fetchpriority="high"
          />
        </picture>
      </div>

      {/* ================= 2. CONSULTATION FORM & BRAND AMBASSADOR ================= */}
      <section className={styles.formSectionContainer} aria-label="Contact Consultation Form">
        {/* Guru Randhawa Brand Ambassador Side */}
        <div className={styles.guruMediaWrapper}>
          <picture className={styles.guruPicture}>
            <source
              type="image/avif"
              media="(max-width: 430px)"
              srcSet="/guruCollection/guru-solo-landscape-640.avif"
            />
            <source
              type="image/avif"
              srcSet="/guruCollection/guru-solo-landscape-640.avif 640w, /guruCollection/guru-solo-landscape-960.avif 960w, /guruCollection/guru-solo-landscape-1264.avif 1264w"
              sizes="(max-width: 767px) calc(100vw - 24px), (max-width: 1100px) 45vw, 490px"
            />
            <source
              type="image/webp"
              srcSet="/guruCollection/guru-solo-landscape.webp"
            />
            <img
              src="/guruCollection/guru-solo-landscape.jpg"
              alt="Guru Randhawa - Official Brand Ambassador InfraMantra"
              className={styles.guruImg}
              width={1264}
              height={848}
              loading="eager"
              fetchpriority="high"
            />
          </picture>

          {/* Floating Top Luxury Trust Chip */}
          <div className={styles.guruFloatingTopBadge}>
            <span className={styles.guruTopBadgeStar}>✦</span>
            <span>Official Brand Ambassador</span>
          </div>

          {/* Glassmorphic Endorsement Card */}
          <div className={styles.guruBadgeOverlay}>
            <div className={styles.guruBadgeContent}>
              <span className={styles.guruName}>Guru Randhawa</span>
              <span className={styles.guruTag}>
                <span className={styles.guruVerifiedDot} /> Official Brand Ambassador
              </span>
              <p className={styles.guruEndorsement}>
                &ldquo;Guiding your journey to India&apos;s most prestigious residential &amp; investment addresses.&rdquo;
              </p>
            </div>
          </div>
        </div>

        {/* Clean Luxury Consultation Form Card */}
        <div id="consultation-form" className={styles.formCard}>
          <div className={styles.formHeaderBlock}>
            <span className={styles.formBadgePill}>
              <span className={styles.formBadgeDot} /> Private Client Advisory
            </span>
            <h2 className={styles.formHeading}>
              Let&apos;s Find Your <span className={styles.goldHighlight}>Dream Home</span> Together!
            </h2>
            <p className={styles.formSubText}>
              Share your details below and our senior property advisor will get in touch with curated,
              pre-verified projects matching your lifestyle and investment goals.
            </p>
          </div>

          <form onSubmit={handleSubmit} className={styles.formBody} noValidate>
            {/* Field 1: Full Name */}
            <div className={styles.fieldGroup}>
              <label htmlFor="contact-name" className={styles.fieldLabel}>
                Full Name <span className={styles.requiredMark}>*</span>
              </label>
              <input
                id="contact-name"
                name="name"
                type="text"
                placeholder="Enter your full name"
                value={formData.name}
                onChange={(e) => {
                  const alphabeticValue = e.target.value.replace(/[^a-zA-Z\s]/g, "");
                  setFormData((prev) => ({ ...prev, name: alphabeticValue }));
                }}
                className={styles.inputField}
                required
              />
            </div>

            {/* Field 2: Phone Number (PhoneInput) */}
            <div className={styles.fieldGroup}>
              <label htmlFor="contact-phone" className={styles.fieldLabel}>
                Phone Number <span className={styles.requiredMark}>*</span>
              </label>
              <PhoneInput
                country={"in"}
                enableSearch={true}
                value={formData.phoneNumber}
                onChange={(phone) => setFormData((prev) => ({ ...prev, phoneNumber: phone }))}
                placeholder="Phone number"
                inputProps={{
                  id: "contact-phone",
                  required: true,
                  name: "phoneNumber",
                }}
                containerClass={styles.phoneContainer}
                inputClass={styles.phoneInput}
                buttonClass={styles.phoneButton}
              />
            </div>

            {/* Field 3: E-mail */}
            <div className={styles.fieldGroup}>
              <label htmlFor="contact-email" className={styles.fieldLabel}>
                E-mail Address <span className={styles.requiredMark}>*</span>
              </label>
              <input
                id="contact-email"
                name="email"
                type="email"
                placeholder="name@example.com"
                value={formData.email}
                onChange={handleInputChange}
                className={styles.inputField}
                required
              />
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={isSubmitting}
              className={styles.submitButton}
              aria-label="Submit Contact Form"
            >
              {isSubmitting ? (
                <span className={styles.btnSpinnerWrap}>
                  <span className={styles.spinner} aria-hidden="true" />
                  Connecting with Advisor...
                </span>
              ) : (
                <>
                  <span>Contact Now</span>
                  <span className={styles.btnArrow}>&rarr;</span>
                </>
              )}
            </button>

            {/* Terms & Privacy Note */}
            <p className={styles.formDisclaimer}>
              By submitting, I accept Inframantra{" "}
              <Link href="/page/disclaimer">
                <a className={styles.disclaimerLink}>Terms &amp; Conditions</a>
              </Link>{" "}
              and{" "}
              <Link href="/page/privacy-policy">
                <a className={styles.disclaimerLink}>Privacy Policy</a>
              </Link>
            </p>
          </form>
        </div>
      </section>

      {/* ================= 3. PROVEN TRACK RECORD METRICS BAR ================= */}
      <section className={styles.statsSectionWrapper} aria-label="Inframantra Key Highlights">
        <div className={styles.statsGrid}>
          {STATS_DATA.map((st, sIdx) => (
            <div key={sIdx} className={styles.statTile}>
              <span className={styles.statValue}>{st.value}</span>
              <span className={styles.statLabel}>{st.label}</span>
              <span className={styles.statDesc}>{st.desc}</span>
            </div>
          ))}
        </div>
      </section>

      {/* ================= 5. WHY CHOOSE US SECTION (SERVICE CARD ARCHITECTURE) ================= */}
      <section className={styles.whySectionWrapper} aria-labelledby="why-heading">
        <div className={styles.sectionHeaderCommon}>
          <span className={styles.sectionEyebrow}>Our Value Proposition • Client First</span>
          <h2 id="why-heading" className={styles.sectionMainHeading}>
            Why Choose InfraMantra?
          </h2>
          <p className={styles.sectionSubDesc}>
            We combine deep real estate intelligence, fiduciary advisory, and complete end-to-end
            assistance to deliver a seamless property acquisition experience.
          </p>
        </div>

        <div className={styles.whyCardList}>
          {WHY_CHOOSE_US_DATA.map((item, index) => {
            const isEven = index % 2 === 1;
            return (
              <article
                key={item.id}
                className={`${styles.whyCard} ${isEven ? styles.whyCardReverse : ""}`}
              >
                {/* Compact Media Box (Max 320px, Height 210px) */}
                <div className={styles.whyMedia}>
                  <img
                    src={item.img}
                    alt={item.alt}
                    width={640}
                    height={420}
                    loading="lazy"
                    className={styles.whyImg}
                  />
                </div>

                {/* Content Side with Tag, Title, Desc, Features & Action Button */}
                <div className={styles.whyContent}>
                  <span className={styles.whyTag}>{item.tag}</span>
                  <h3 className={styles.whyCardTitle}>{item.title}</h3>
                  <p className={styles.whyCardDesc}>{item.desc}</p>

                  <ul className={styles.whyFeatureList}>
                    {item.features.map((feat, fIdx) => (
                      <li key={fIdx} className={styles.whyFeatureItem}>
                        <span className={styles.whyFeatureCheck}>✔</span>
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>

                  <button
                    type="button"
                    onClick={scrollToForm}
                    className={styles.whyActionBtn}
                    aria-label={`Inquire about ${item.title}`}
                  >
                    Inquire Now →
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* ================= 6. TIER-1 DEVELOPER PARTNERS TRUST BANNER ================= */}
      <section className={styles.partnersSectionWrapper} aria-labelledby="partners-heading">
        <div className={styles.sectionHeaderCommon}>
          <span className={styles.sectionEyebrow}>Direct Builder Network • 50+ Partners</span>
          <h2 id="partners-heading" className={styles.sectionMainHeading}>
            Trusted by India&apos;s Leading Developers
          </h2>
          <p className={styles.sectionSubDesc}>
            We hold official channel partnerships with the country&apos;s most reputable real estate developers,
            giving you verified inventory, priority allotments, and developer-direct pricing.
          </p>
        </div>

        <div className={styles.developerShowcaseContainer}>
          <DeveloperShowcase />
        </div>
      </section>

      {/* ================= 7. LOCATION SECTION (OFFICE & MAP) ================= */}
      <section className={styles.locationSectionContainer} aria-labelledby="location-heading">
        <div className={styles.sectionHeaderCommon}>
          <span className={styles.sectionEyebrow}>Headquarters • Executive Suites</span>
          <h2 id="location-heading" className={styles.sectionMainHeading}>
            Visit Our Corporate Campus
          </h2>
          <p className={styles.sectionSubDesc}>
            Drop by our headquarters in Gurugram for an in-person discovery consultation with senior
            advisors over coffee in our executive investor lounge.
          </p>
        </div>

        <div className={styles.locationGridWrap}>
          {/* Interactive Location Map (Ultra-fast MapFacade, 0 Google scripts on load) */}
          <div className={styles.mapContainer}>
            <MapFacade width={600} height={255} className={styles.mapFrame} />
          </div>

          {/* Official Single Office Address Card */}
          <div className={styles.addressCard}>
            <div className={styles.addressHeaderRow}>
              <span className={styles.locationPinIcon} aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="currentColor" width="28" height="28">
                  <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z" />
                </svg>
              </span>
              <div className={styles.addressTitleBlock}>
                <span className={styles.addressCityBadge}>Corporate Headquarters</span>
                <h3 className={styles.addressCityName}>Gurgaon</h3>
              </div>
            </div>

            <p className={styles.addressStreet}>
              95, Institutional Area, Sector 32, Gurugram, Haryana 122002
            </p>

            <p className={styles.addressLandmark}>
              <strong>Landmark:</strong> Near Medanta / Subhash Chowk, NH-48 Corridor
            </p>

            <div className={styles.addressDetailsList}>
              <div className={styles.addressDetailItem}>
                <span className={styles.detailKey}>Visiting Hours:</span>
                <span className={styles.detailVal}>Mon – Sun: 9:30 AM – 7:30 PM</span>
              </div>
              <div className={styles.addressDetailItem}>
                <span className={styles.detailKey}>Direct Helpline:</span>
                <a href="tel:+918698009900" className={styles.detailPhoneLink}>
                  +91 86 9800 9900
                </a>
              </div>
            </div>

            <div className={styles.addressActions}>
              <a
                href="https://www.google.com/maps/dir/?api=1&destination=INFRAMANTRA+95+Institutional+Area+Sector+32+Gurugram+122002"
                target="_blank"
                rel="noopener noreferrer"
                className={styles.directionsBtn}
                aria-label="Get directions to Inframantra office on Google Maps"
              >
                Get Directions ↗
              </a>
              <a
                href="tel:+918698009900"
                className={styles.callOfficeBtn}
                aria-label="Call Inframantra Gurgaon Office"
              >
                Call Office
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ================= 8. FREQUENTLY ASKED QUESTIONS ACCORDION ================= */}
      <section className={styles.faqSectionWrapper} aria-labelledby="faq-heading">
        <div className={styles.sectionHeaderCommon}>
          <span className={styles.sectionEyebrow}>Clarity &amp; Confidence • Buyer Guide</span>
          <h2 id="faq-heading" className={styles.sectionMainHeading}>
            Frequently Asked Questions
          </h2>
          <p className={styles.sectionSubDesc}>
            Clear, transparent answers regarding our zero-brokerage advisory model, scheduling site visits,
            and home loan assistance.
          </p>
        </div>

        <div className={styles.faqList}>
          {FAQ_ITEMS.map((item, index) => {
            const isOpen = activeFaq === index;
            return (
              <div key={index} className={`${styles.faqCard} ${isOpen ? styles.faqCardOpen : ""}`}>
                <button
                  type="button"
                  onClick={() => toggleFaq(index)}
                  className={styles.faqTrigger}
                  aria-expanded={isOpen}
                >
                  <span className={styles.faqQuestionText}>{item.q}</span>
                  <span className={styles.faqToggleIcon} aria-hidden="true">
                    {isOpen ? "−" : "+"}
                  </span>
                </button>
                {isOpen && (
                  <div className={styles.faqAnswerBody}>
                    <p className={styles.faqAnswerText}>{item.a}</p>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      <hr className={styles.sectionDivider} />

      {/* ================= 9. CONTACT DETAILS STRIP ================= */}
      <footer className={styles.contactDetailsStrip} aria-label="Direct Contact Details">
        <div className={styles.contactStripTitleBox}>
          <h3 className={styles.contactStripHeader}>Contact Us Now!</h3>
          <p className={styles.contactStripSub}>Connect directly with our advisory desk across your preferred channel.</p>
        </div>

        <div className={styles.contactChannelsRow}>
          {/* Phone */}
          <a href="tel:+918698009900" className={styles.contactItemLink}>
            <span className={styles.contactItemIcon} aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="currentColor" width="20" height="20">
                <path d="M6.62 10.79a15.05 15.05 0 0 0 6.59 6.59l2.2-2.2a1 1 0 0 1 1.02-.24c1.12.37 2.33.57 3.57.57a1 1 0 0 1 1 1V20a1 1 0 0 1-1 1C10.3 21 3 13.7 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.24.2 2.45.57 3.57a1 1 0 0 1-.25 1.02l-2.2 2.2z" />
              </svg>
            </span>
            <span>+91 86 9800 9900</span>
          </a>

          {/* Email */}
          <a href="mailto:info@inframantra.com" className={styles.contactItemLink}>
            <span className={styles.contactItemIcon} aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="currentColor" width="20" height="20">
                <path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z" />
              </svg>
            </span>
            <span>info@inframantra.com</span>
          </a>

          {/* WhatsApp */}
          <a
            href="https://wa.me/918698009900?text=Hi%20InfraMantra%2C%20I%20would%20like%20to%20connect%20regarding%20property%20consultation"
            target="_blank"
            rel="noopener noreferrer"
            className={styles.contactItemLink}
          >
            <span className={`${styles.contactItemIcon} ${styles.whatsappIcon}`} aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="currentColor" width="20" height="20">
                <path d="M12.04 2c-5.46 0-9.91 4.45-9.91 9.91 0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.82 9.82 0 0 0 12.04 2m.01 1.67c4.54 0 8.24 3.7 8.24 8.24 0 2.2-.86 4.28-2.42 5.84a8.19 8.19 0 0 1-5.82 2.41c-1.42 0-2.82-.37-4.06-1.11l-.29-.17-3.02.79.81-2.94-.19-.3a8.17 8.17 0 0 1-1.25-4.27c0-4.54 3.7-8.24 8.24-8.24m4.52 11.66c-.25-.13-1.47-.72-1.7-.81-.23-.08-.39-.13-.56.13-.17.25-.64.81-.79.97-.14.17-.29.19-.54.06-.25-.13-1.07-.39-2.03-1.25-.75-.67-1.26-1.5-1.41-1.75-.15-.25-.02-.39.11-.51.11-.11.25-.29.38-.44.13-.14.17-.25.25-.42.08-.17.04-.31-.02-.44-.06-.13-.56-1.35-.77-1.85-.2-.49-.41-.42-.56-.43h-.48c-.17 0-.44.06-.67.31-.23.25-.88.86-.88 2.1 0 1.24.9 2.44 1.03 2.61.13.17 1.77 2.7 4.29 3.78.6.26 1.07.41 1.43.53.6.19 1.15.16 1.58.1.48-.07 1.47-.6 1.68-1.18.21-.58.21-1.08.15-1.18-.06-.1-.23-.17-.48-.29z" />
              </svg>
            </span>
            <span>WhatsApp Connect</span>
          </a>
        </div>
      </footer>
    </div>
  );
}
