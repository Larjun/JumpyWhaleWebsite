import { Box } from "@mantine/core";
import { useEffect } from "react";
import { Outlet, useLocation } from "react-router-dom";
import { pageFor } from "../data/pages";
import Footer from "./Footer";
import Header from "./Header";

/** Header, page and footer. Sets the title and scrolls to the top on each page. */
export default function SiteLayout() {
  const { pathname } = useLocation();

  useEffect(() => {
    document.title = pageFor(pathname).title;
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [pathname]);

  return (
    <Box
      style={{ display: "flex", flexDirection: "column", minHeight: "100vh" }}
    >
      <Header />
      <Box component="main" style={{ flex: 1 }}>
        <Outlet />
      </Box>
      <Footer />
    </Box>
  );
}
