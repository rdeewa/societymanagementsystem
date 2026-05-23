import { useEffect, useRef } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { App as CapacitorApp } from "@capacitor/app";
import { Capacitor } from "@capacitor/core";

const BackButtonHandler = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const exiting = useRef(false);

  useEffect(() => {
    if (!Capacitor.isNativePlatform()) return;

    const sub = CapacitorApp.addListener("backButton", () => {
      const exitRoutes = ["/", "/home"];

      if (exitRoutes.includes(location.pathname)) {
        if (exiting.current) return;
        exiting.current = true;
        CapacitorApp.exitApp();
      } else {
        if (window.history.length > 1) {
          navigate(-1);
        } else {
          navigate("/home", { replace: true });
        }
      }
    });

    return () => sub.remove();
  }, [navigate, location.pathname]);

  return null;
};

export default BackButtonHandler;
