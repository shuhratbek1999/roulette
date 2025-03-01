import "react-quill/dist/quill.snow.css";
import { BrowserRouter } from "react-router-dom";
import JWTAuthProvider from "./auth/JWTAuthProvider";
import { ConfigProvider } from "antd";
import { QueryClient, QueryClientProvider } from "react-query";
import AppLayout from "./layouts/index";
import { LanguageProvider, LOCALES } from "./i18n";

const queryClient = new QueryClient();

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <BrowserRouter>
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
    </QueryClientProvider>
  );
}

export default App;
