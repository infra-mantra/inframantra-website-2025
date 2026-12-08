import React, { useState } from "react";
import styles from "./Faq.module.css";
import PopUpForm from "../shared/forms/CTANEW.jsx";

function FaqSection({ propertyData, faqs = propertyData?.faqs || [], name, onEnquire }) {
  const [activeIndex, setActiveIndex] = useState(null);

  const [popForm, setPopForm] = useState(false);
  const toggleFAQ = (index) => {
    setActiveIndex(activeIndex === index ? null : index);
  };
  const onClickOff = (val) => setPopForm(val);
  const handleform = onEnquire || (() => setPopForm(true));

  return (
    <section className={styles.faqSection}>
      {faqs.length > 0 && (
        <h2 className={styles.faqHeading}>
          Frequently Asked <span>Questions</span>
        </h2>
      )}

      <div className={styles.faqContainer}>
        {faqs.map((item, index) => (
          <div
            key={index}
            className={`${styles.faqItem} ${activeIndex === index ? styles.active : ""}`}
          >
            <button type="button" className={styles.faqQuestion} onClick={() => toggleFAQ(index)} aria-expanded={activeIndex === index}>
              <span className={styles.faqNumber}>
                {index + 1 < 10 ? `0${index + 1}` : index + 1}
              </span>
              <span className={styles.faqText}>{item.question}</span>
              <span className={styles.icon} aria-hidden="true">{activeIndex === index ? "-" : "+"}</span>
            </button>

            {activeIndex === index && <div className={styles.faqAnswer}>{item.answer}</div>}
          </div>
        ))}
      </div>

      {faqs.length > 0 && (
        <div className={styles.faqCta}>
          <div className={styles.faqCtaLeft}>
            <div className={styles.faqCtaIcon}>💬</div>
            <div>
              <h3>Still have a question?</h3>
              <p>Our Expert Team is here to help you with your additional question</p>
            </div>
          </div>

          <button className={styles.faqCtaButton} type="button" onClick={handleform}>
            📞 Contact Us
          </button>
        </div>
      )}
      {!onEnquire && (
        <PopUpForm
          popUpenable={popForm}
          onClickOff={onClickOff}
          text="OUR EXPERT TEAM IS HERE TO HELP YOU WITH YOUR QUERY."
          id="propertyIndividualFaq"
          name={name}
        />
      )}
    </section>
  );
}

export default FaqSection;
