import "react-quill/dist/quill.snow.css";
import { BrowserRouter } from "react-router-dom";
import { JWTAuthProvider } from "./auth/JWTAuthProvider";
import { ConfigProvider } from "antd";
import { QueryClient } from "react-query";
import AppLayout from "./layouts/index";
import { LanguageProvider, LOCALES } from "./i18n";
import ReactQueryProvider from "./Providers/react-query";
import ScrollToTop from "./components/ScrollToTop";

const queryClient = new QueryClient();

function App() {
  return (
    <ReactQueryProvider>
      <BrowserRouter>
        <ScrollToTop />
        <LanguageProvider defaultLocale={LOCALES.UZBEK}>
          <ConfigProvider
            theme={{
              token: {
                // colorPrimary: "#1f6fdf",
              },
            }}
          >
            <JWTAuthProvider>
              <AppLayout />
            </JWTAuthProvider>
          </ConfigProvider>
        </LanguageProvider>
      </BrowserRouter>
    </ReactQueryProvider>
  );
}

export default App;
