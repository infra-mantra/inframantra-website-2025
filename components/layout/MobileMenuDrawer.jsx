import React from "react";
import { IoMdCall, IoMdMail, IoMdPin } from "react-icons/io";
import { IoClose } from "react-icons/io5";
import { FaHome, FaBuilding, FaHeart } from "react-icons/fa";
import { GrServices } from "react-icons/gr";
import {
  MdContactMail,
  MdOutlineSpeakerNotes,
  MdOutlinePermMedia,
  MdOutlineGavel,
  MdOutlinePolicy,
  MdOutlineReportProblem,
  MdOutlineCalculate,
} from "react-icons/md";
import { IoIosPeople } from "react-icons/io";
import { PiHandshakeThin } from "react-icons/pi";
import { SocialIcon } from "react-social-icons";

/*
  The contents of the phone menu drawer (links, social icons, contact details).

  It lives in its own file so it can be loaded only when the drawer is opened
  (see MobileNavigationComponents.jsx). Its icon sets and react-social-icons
  were ~40 KB of JavaScript that every phone downloaded with the header, before
  the first paint, for a drawer that is closed on page load.

  Props come from MobileMenu, which still owns the open/closed state:
    toggleDrawer(false)  closes the drawer
    handleNavigation     goes to a page and closes the drawer
    isActive(path)       the colour for a menu item (gold on the current page)
    shortlistCount       number shown next to "Shortlist"
*/
const MobileMenuDrawer = ({ toggleDrawer, handleNavigation, isActive, shortlistCount }) => (
  <div
    style={{
      width: "100%",
      height: "100%",
      boxSizing: "border-box",
      overflowY: "auto",
      display: "flex",
      flexDirection: "column",
      backgroundColor: "var(--theme-surface, #fff)",
      color: "var(--theme-ink, #1a1a1a)",
      padding: "20px",
      overflowX: "hidden",
    }}
  >
    {/* Header with Logo and Close Button */}
    <div
      style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
      }}
    >
      <img
        className="navLogoOnSurface"
        src="/logos/inframantra-original-dark.webp"
        alt="Inframantra Logo"
        width={150}
        height={30}
        style={{ width: "150px" }}
      />
      <IoClose
        size={30}
        onClick={toggleDrawer(false)}
        style={{ cursor: "pointer" }}
      />
    </div>

    {/* Navigation Items */}
    <div style={{ marginTop: "30px" }}>
      <MenuItem
        icon={<FaHome />}
        text="Home"
        path=""
        onClick={handleNavigation}
        activeColor={isActive("")}
      />
      {/* <MenuItem icon={<FaBuilding />} text="USA Properties " path="usa-nri" onClick={handleNavigation} activeColor={isActive('nri')} /> */}
      {/* <MenuItem icon={<IoIosPeople />} text="NRI EXPO" path="usa-nri-event" onClick={handleNavigation} activeColor={isActive('usa-nri-event')} /> */}
      <MenuItem
        icon={<FaBuilding />}
        text="Properties"
        path="property-listing/search/property-in-india"
        onClick={handleNavigation}
        activeColor={isActive("property-listing/search/property-in-india")}
      />
      <MenuItem
        icon={<FaHeart />}
        text={shortlistCount ? `Shortlist (${shortlistCount})` : "Shortlist"}
        path="shortlist"
        onClick={handleNavigation}
        activeColor={isActive("shortlist")}
      />
      <MenuItem
        icon={<GrServices />}
        text="Services"
        path="our-services"
        onClick={handleNavigation}
        activeColor={isActive("our-services")}
      />
      <MenuItem
        icon={<MdOutlineCalculate />}
        text="Calculators"
        path="calculators"
        onClick={handleNavigation}
        activeColor={isActive("calculators")}
      />
      <MenuItem
        icon={<MdContactMail />}
        text="Contact Us"
        path="contact-us"
        onClick={handleNavigation}
        activeColor={isActive("contact-us")}
      />
    </div>

    <Divider />

    {/* Secondary Nav */}
    <MenuItem
      icon={<IoIosPeople />}
      text="About Us"
      path="about-us"
      onClick={handleNavigation}
      activeColor={isActive("about-us")}
    />
    <MenuItem
      icon={<MdOutlineSpeakerNotes />}
      text="Testimonials"
      path="testimonials"
      onClick={handleNavigation}
      activeColor={isActive("testimonials")}
    />
    <MenuItem
      icon={<MdOutlinePermMedia />}
      text="Media And Blogs"
      path="blog"
      onClick={handleNavigation}
      activeColor={isActive("blog")}
    />

    <Divider />

    {/* Tertiary Nav */}
    <MenuItem
      icon={<MdOutlineGavel />}
      text="Terms And Conditions"
      path="page/terms-conditions"
      onClick={handleNavigation}
      activeColor={isActive("page/terms-conditions")}
    />
    <MenuItem
      icon={<MdOutlinePolicy />}
      text="Privacy Policy"
      path="page/privacy-policy"
      onClick={handleNavigation}
      activeColor={isActive("page/privacy-policy")}
    />
    <MenuItem
      icon={<MdOutlineReportProblem />}
      text="Disclaimer"
      path="page/disclaimer"
      onClick={handleNavigation}
      activeColor={isActive("page/disclaimer")}
    />
    <MenuItem
      icon={<PiHandshakeThin />}
      text="User Agreement"
      path="page/user-agreement"
      onClick={handleNavigation}
      activeColor={isActive("page/user-agreement")}
    />

    <Divider />

    {/* Social Icons */}
    <p style={{ marginBottom: "10px", fontWeight: "bold" }}>Social Media Links</p>
    <div style={{ display: "flex", gap: "10px", flexWrap: "wrap" }}>
      <SocialIcon url="https://instagram.com/inframantraofficial" />
      <SocialIcon url="https://youtube.com/@inframantraofficial" />
      <SocialIcon url="https://facebook.com/inframantraofficial" />
    </div>

    <Divider />

    {/* Company Details */}
    <div style={{ marginTop: "10px" }}>
      <DetailItem icon={<IoMdCall />} text="+91 86 9800 9900" />
      <DetailItem icon={<IoMdMail />} text="info@inframantra.com" />
      <DetailItem
        icon={<IoMdPin />}
        text="95, Institutional Area, Sector 32, Gurugram, Haryana 122002"
      />
    </div>
  </div>
);

// Helper components
const MenuItem = ({ icon, text, path, onClick, activeColor }) => (
  <div
    onClick={() => onClick(path)}
    style={{
      display: "flex",
      alignItems: "center",
      padding: "10px 0",
      cursor: "pointer",
      color: activeColor,
    }}
  >
    <span style={{ marginRight: "10px" }}>{icon}</span>
    <span>{text}</span>
  </div>
);

const DetailItem = ({ icon, text }) => (
  <div style={{ display: "flex", alignItems: "center", marginBottom: "10px" }}>
    <span style={{ color: "var(--theme-accent-text, #76521b)" }}>{icon}</span>
    <p style={{ marginLeft: "10px" }}>{text}</p>
  </div>
);

const Divider = () => (
  <div
    style={{
      width: "100%",
      height: "1px",
      backgroundColor: "var(--theme-border, #ccc)",
      margin: "15px 0",
    }}
  />
);

export default MobileMenuDrawer;
