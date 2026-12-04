import { useEffect } from "react";
import { Outlet, ScrollRestoration } from "react-router-dom";
import { useAppSelector } from "@/app/hooks";
import Header from "./Header";
import Footer from "./Footer";

export default function MainLayout() {
  const lang = useAppSelector((s) => s.lang.lang);

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  return (
    <>
      <Header />
      <main>
        <Outlet />
      </main>
      <Footer />
      <ScrollRestoration />
    </>
  );
}
