import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { MantineProvider } from "@mantine/core";
import "@mantine/core/styles.css";
import { BrowserRouter } from "react-router-dom";
import SmoothScroll from "./layout/SmoothScroll";
import "@fontsource/blinker/400.css";
import "@fontsource/blinker/600.css";
import "@fontsource/blinker/700.css";
import "@fontsource/michroma/400.css";
import "./index.css";
import App from "./App.tsx";
import { theme } from "./theme";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <MantineProvider theme={theme} forceColorScheme="dark">
      <SmoothScroll>
        <BrowserRouter>
          <App />
        </BrowserRouter>
      </SmoothScroll>
    </MantineProvider>
  </StrictMode>,
);
