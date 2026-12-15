import React from "react";
import Wrapper from "../../components/shared/Wrapper.jsx";
import Section from "../../components/shared/Section.jsx";
import styles from "./[pageId].module.css";

const DetailPage = ({ allData }) => {
  return (
    <Wrapper title={allData.detail.metaTitle} description={allData.detail.metaDescription}>
      <div className={styles.legalPage}>
        <Section classes="content-page-header" pageWidth="container">
          <h1 className={`section-title ${styles.legalTitle}`}>{allData.detail.title}</h1>
        </Section>
        <Section classes="content-page-body" pageWidth="container">
          <div
            className={`content ${styles.legalContent}`}
            dangerouslySetInnerHTML={{ __html: allData.detail.description }}
          />
        </Section>
      </div>
    </Wrapper>
  );
};

async function fetchPages(query = "") {
  const res = await fetch(`${process.env.apiUrl}/pages/pageDetail${query}`);
  if (!res.ok) throw new Error(`CMS returned HTTP ${res.status}`);
  const data = await res.json();
  if (!Array.isArray(data?.result)) throw new Error("Invalid CMS page list");
  return data.result;
}

export async function getStaticPaths() {
  try {
    const pages = await fetchPages();
    const paths = pages.map((post) => ({
      params: { pageId: post.slug },
    }));
    return { paths, fallback: "blocking" };
  } catch (err) {
    console.warn("Could not list CMS pages:", err.message);
    return { paths: [], fallback: "blocking" };
  }
}

export async function getStaticProps({ params }) {
  const { pageId } = params;
  let page;
  try {
    const pages = await fetchPages(`?slug=${encodeURIComponent(pageId)}`);
    page = pages.find((item) => item.slug === pageId);
  } catch (err) {
    console.warn(`Could not fetch CMS page ${pageId}:`, err.message);
  }

  // The list endpoint also includes full page content.
  if (!page) {
    try {
      const pages = await fetchPages();
      page = pages.find((item) => item.slug === pageId);
    } catch (err) {
      console.error(`Could not load CMS page list for ${pageId}:`, err.message);
    }
  }
  if (!page) return { notFound: true, revalidate: 10 };

  const detail = {
    title: page.title ?? "",
    description: page.description ?? "",
    metaTitle: page.meta_title ?? page.title ?? "",
    metaDescription: page.meta_description ?? "",
  };
  return { props: { allData: { detail } }, revalidate: 10 };
}

export default DetailPage;
