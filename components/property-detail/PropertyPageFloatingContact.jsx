import React, { useState, useRef, useEffect } from "react";
import PropertyWrapper from "./PropertyWrapper.jsx";
import PropertyEnquiryArtwork from "./PropertyEnquiryArtwork.jsx";
import ReCAPTCHA from "react-google-recaptcha";
import PhoneInput from "react-phone-input-2";
import "react-phone-input-2/lib/style.css";

import styles from "./PropertyPageFloatingContact.module.css";
import fld from "../shared/forms/formFields.module.css";

import Ajax1 from "../lib/ajax1.js";
import { toast } from "react-toastify";
import { useRouter } from "next/router";
import { FaPhoneAlt, FaWhatsapp } from "react-icons/fa";
import { useRecaptchaEnabled } from "../lib/recaptcha.js";
import { PHONE_TEL, TEL_HREF, WHATSAPP_URL } from "../lib/siteConfig.js";

const contactFormStyles = {
  textField: {
    marginBottom: "10px",
    width: "100%",
    padding: "10px",
    boxSizing: "border-box",
    borderRadius: "4px",
    border: "1px solid #ccc",
  },

  checkBox: {
    display: "flex",
    flexDirection: "row",
    justifyContent: "space-around",
    marginBottom: "30px",
    width: "100%",
  },
};

/*
  `name` does two jobs: it is the heading AND the projectName sent with the
  lead. That is fine when it is a property name, but a caller whose lead label
  is not a display string (the bottom bar sends "Form Submitted from Bottom
  Bar") had it printed as the title. `title` separates the two and defaults to
  `name`, so every existing caller is unaffected.
*/
function PropertyPageFloatingContact({
  name,
  // Supplied when this form is shown inside the enquiry modal. Rendered inline
  // on the property page, where there is nothing to close, it stays undefined.
  onClose,
}) {
  const router = useRouter();

  const [isDesktop, setIsDesktop] = useState(true);
  const [isMobile, setIsMobile] = useState(true);

  const checkScreenWidth = () => {
    setIsDesktop(window.innerWidth >= 768);
    setIsMobile(window.innerWidth <= 768);
  };

  useEffect(() => {
    checkScreenWidth();

    window.addEventListener("resize", checkScreenWidth);

    return () => {
      window.removeEventListener("resize", checkScreenWidth);
    };
  }, []);

  const [formData, setFormData] = useState({
    projectName: name || "",
    name: "",
    email: "",
    phoneNumber: "",
    configuration: "",
  });

  /*
    This form collected a phone number with no consent capture at all, while
    CtaForHome, SinglePropertyCta, CTANEW, POPUPCTA and StickyProperty all take
    it and send it with the lead. Same default (checked) and same payload key as
    SinglePropertyCta, so the backend sees an identical shape either way.
  */
  const [whatsappConsent, setWhatsappConsent] = useState(true);

  const [captchaToken, setCaptchaToken] = useState(null);

  const [captchaError, setCaptchaError] = useState("");

  const recaptchaRef = useRef(null);
  const recaptchaEnabled = useRecaptchaEnabled();

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData({
      ...formData,
      [name]: value,
    });
  };

  const handleCaptchaChange = (token) => {
    setCaptchaToken(token);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      // The widget is only mounted where the site key is valid (see
      // components/lib/recaptcha.js), so the ref can legitimately be null on a
      // preview or local host. Calling executeAsync() on null would throw into
      // the catch below and the enquiry would silently never send — so submit
      // without a token there, exactly as the other two forms already do.
      const token = recaptchaRef.current ? await recaptchaRef.current.executeAsync() : null;

      setCaptchaToken(token);

      const action = {
        method: "POST",
        url: "/enquiry/project",
        data: {
          ...formData,
          message: whatsappConsent,
          captchaToken: token,
        },
        token: false,
      };

      const response = await Ajax1(action);

      if (response.data.status === "success") {
        toast.success("Enquiry sent successfully");

        router.push("/thank-you");
      } else {
        toast.error(`Failed to send enquiry: ${response.data.error}`);
      }
    } catch (error) {
      toast.error(`Failed to send enquiry: ${error.message}`);
    }
  };

  return (
    <PropertyWrapper className={onClose ? styles.imEnqWithHero : undefined}>
      {onClose && (
        <div className={styles.imEnqMedia}>
          <PropertyEnquiryArtwork />
          <div className={styles.imEnqContactLinks}>
            <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer">
              <FaWhatsapp aria-hidden="true" /> WhatsApp
            </a>
            <a href={TEL_HREF}>
              <FaPhoneAlt aria-hidden="true" /> {PHONE_TEL.replace(/^(\+91)(\d{5})(\d{5})$/, "$1 $2 $3")}
            </a>
          </div>
        </div>
      )}
      {onClose && (
        <button
          type="button"
          className={styles.imEnqClose}
          onClick={onClose}
          aria-label="Close enquiry form"
        >
          &times;
        </button>
      )}
      <form className={styles.imEnqForm} onSubmit={handleSubmit}>
        <header className={styles.imEnqHead}>
          <h2 className={styles.imEnqTitle}>Please share your contact details</h2>
          <p className={styles.imEnqEyebrow}>To unlock exclusive deals</p>
        </header>

        <div className={fld.imFldStack}>
          {/* Floating labels: the label follows the input so it can be driven by
                :focus / :placeholder-shown on the preceding sibling. placeholder must
                be a single space — an empty one counts as absent and never matches. */}
          <div className={fld.imFldGroup}>
            <input
              className={fld.imFldInput}
              type="text"
              id="name"
              required={true}
              name="name"
              autoComplete="name"
              placeholder=" "
              value={formData.name}
              onChange={(e) => {
                const alphabeticValue = e.target.value.replace(/[^a-zA-Zs]/g, "");
                setFormData({ ...formData, name: alphabeticValue });
              }}
            />
            <label className={fld.imFldLabel} htmlFor="name">
              Name<span aria-hidden="true">*</span>
            </label>
          </div>

          <div className={`${fld.imFldGroup} ${fld.imFldPhone}`}>
            <PhoneInput
              country={"in"}
              enableSearch={true}
              value={formData.phoneNumber}
              onChange={(phone) => setFormData({ ...formData, phoneNumber: phone })}
              placeholder="00000 00000"
              inputProps={{ id: "enquiry-phone", name: "phone", autoComplete: "tel" }}
            />
            <label className={fld.imFldLabel} htmlFor="enquiry-phone">
              Phone number<span aria-hidden="true">*</span>
            </label>
          </div>

          <div className={fld.imFldGroup}>
            <input
              className={fld.imFldInput}
              type="email"
              id="email"
              name="email"
              autoComplete="email"
              placeholder=" "
              value={formData.email}
              onChange={handleChange}
              required={true}
            />
            <label className={fld.imFldLabel} htmlFor="email">
              Email address<span aria-hidden="true">*</span>
            </label>
          </div>
        </div>

        <div className={styles.imEnqFoot}>
          <div className="recaptcha-container">
            {/* Only where the site key is registered — elsewhere Google paints an
                "Invalid domain for site key" error box over the form. */}
            {recaptchaEnabled && (
              <ReCAPTCHA
                sitekey="6LfrSTUqAAAAAOy2-j9cNvTIujOI5GKjtMVsn2Uk"
                size="invisible"
                ref={recaptchaRef}
                onChange={handleCaptchaChange}
              />
            )}
          </div>

          <label className={styles.imEnqConsent} htmlFor="imEnqWhatsappConsent">
            <input
              type="checkbox"
              id="imEnqWhatsappConsent"
              checked={whatsappConsent}
              onChange={(e) => setWhatsappConsent(e.target.checked)}
            />
            <span>
              <FaWhatsapp aria-hidden="true" /> I consent/authorize Inframantra to send me updates
              and promotional messages on WhatsApp.
            </span>
          </label>

          <button type="submit" className={fld.imFldSubmit}>
            Submit
          </button>

          <p className={styles.imEnqTerms}>
            *By submitting, I accept Inframantra{" "}
            <a
              href="https://inframantra.com/page/terms-conditions"
              target="_blank"
              rel="noopener noreferrer"
            >
              Terms &amp; Conditions
            </a>{" "}
            and{" "}
            <a
              href="https://inframantra.com/page/privacy-policy"
              target="_blank"
              rel="noopener noreferrer"
            >
              Privacy Policy.
            </a>
          </p>
        </div>
      </form>
    </PropertyWrapper>
  );
}

export default PropertyPageFloatingContact;
