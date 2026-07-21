import { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import Navbar from "./Navbar";
import Footer from "./Footer";
import LoadingScreen from "../components/LoadingScreen";
import ScrollToTopButton from "../components/ScrollToTopButton";
import useLenisScroll from "../hooks/useLenisScroll";

export default function MainLayout({ children }) {
  useLenisScroll();

  useEffect(() => {
    AOS.init({
      duration: 800,
      once: true,
      offset: 60,
      easing: "ease-out-cubic",
    });
  }, []);

  return (
    <div className="min-h-screen bg-surface">
      <LoadingScreen />
      <Navbar />
      <main>{children}</main>
      <Footer />
      <ScrollToTopButton />
    </div>
  );
}
