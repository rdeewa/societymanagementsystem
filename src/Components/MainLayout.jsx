import Footer from "./Footer";
import Header from "./Header";
import { useLocation } from "react-router-dom";

const MainLayout = ({ children }) => {
  const location = useLocation();

  // Hide header on profile page
  // const hideHeaderRoutes = ["/profile"];
  // const hideHeader = hideHeaderRoutes.includes(location.pathname);
  const hideHeaderRoutes = ["/profile", "/change-password"];

const hideHeader = hideHeaderRoutes.some(route =>
  location.pathname.toLowerCase().startsWith(route)
);


  return (
    <div
      style={{
        height: "100dvh",
        display: "flex",
        flexDirection: "column",
        backgroundColor: "#f8f9fa",
        paddingTop: "env(safe-area-inset-top)",
      }}
    >
      {!hideHeader && <Header />}

      <div
        style={{
          flex: 1,
          overflowY: "auto",
          WebkitOverflowScrolling: "touch",
          paddingBottom: "env(safe-area-inset-bottom)",
        }}
      >
        {children}
      </div>

      {/* <Footer/> */}
    </div>
  );
};

export default MainLayout;
