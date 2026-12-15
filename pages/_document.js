import Document, { Html, Head, Main, NextScript } from "next/document";
import { AVAILABLE_THEMES, THEME_STORAGE_KEY } from "../utils/websiteThemes";

const themeValues = JSON.stringify(AVAILABLE_THEMES.map(({ value }) => value));

class MyDocument extends Document {
  render() {
    return (
      <Html lang="en">
        <Head>
          <script
            dangerouslySetInnerHTML={{
              __html: `try { var savedTheme = localStorage.getItem(${JSON.stringify(THEME_STORAGE_KEY)}); if (${themeValues}.indexOf(savedTheme) !== -1) document.documentElement.setAttribute("data-theme", savedTheme); } catch (e) {}`,
            }}
          />
        </Head>
        <body>
          <Main />
          <NextScript />
        </body>
      </Html>
    );
  }
}

export default MyDocument;
