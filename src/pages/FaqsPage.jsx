import { useEffect } from "react";
import Faqs from "../components/Faqs";
import Footer from "../components/Footer";
import Nav from "./Nav";

export default function FaqsPage() {
  useEffect(() => {
    document.title = "FAQs | ATSL";
    return () => {
      document.title = "ATSL";
    };
  }, []);

  return (
    <div className="flex min-h-svh flex-col bg-white">
      <Nav />
      <main className="flex-1 bg-white">
        <Faqs />
      </main>
      <Footer />
    </div>
  );
}
