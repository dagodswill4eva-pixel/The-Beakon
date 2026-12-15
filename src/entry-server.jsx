import { StrictMode } from "react";
import { renderToString } from "react-dom/server";
import { StaticRouter } from "react-router-dom";
import { AppShell, resolveSiteMeta, getStaticPaths, getStructuredData } from "./App.jsx";

export function render(url) {
  return renderToString(
    <StrictMode>
      <StaticRouter location={url}>
        <AppShell />
      </StaticRouter>
    </StrictMode>,
  );
}

export function headFor(url) {
  return {
    ...resolveSiteMeta(url),
    structuredData: getStructuredData(url),
  };
}

export { getStaticPaths };
