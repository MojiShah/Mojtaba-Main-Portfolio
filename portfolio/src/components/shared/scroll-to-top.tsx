"use client";

import { useEffect, useState } from "react";
import { ArrowUp } from "lucide-react";
import { useTranslations } from "next-intl";

import { Button } from "@/components/ui/button";

const SCROLL_THRESHOLD = 240;

export function ScrollToTop() {
  const t = useTranslations("Navigation");
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {

    function handleScroll() {
      setIsVisible(window.scrollY > SCROLL_THRESHOLD);
    }

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  function handleScrollToTop() {
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)",).matches;
    document.getElementById("page-top")?.focus({ preventScroll: true });
    window.scrollTo({
      top: 0,
      behavior: prefersReducedMotion ? "instant" : "smooth",
    });
  }

   if (!isVisible) 
    return null;
  
   return(
    <Button
      type="button"
      variant="default"
      size="icon"
      onClick={handleScrollToTop}
      aria-label={t("backToTop")}
      title={t("backToTop")}
      className="fixed inset-e-4 bottom-[calc(1rem+env(safe-area-inset-bottom))] z-40 size-11 rounded-full shadow-lg
        transition-transform duration-300 motion-safe:hover:-translate-y-1 motion-safe:active:scale-95
        sm:inset-e-6 sm:bottom-6 sm:size-12 lg:size-14"
    >
      <ArrowUp className="size-5" aria-hidden="true"/>
    </Button>);
}
