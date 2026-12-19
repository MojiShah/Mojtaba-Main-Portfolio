"use client";

import { useId, useRef, useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const navigationItems = [
  { href: "#page-top", key: "home" },
  { href: "#about", key: "about",},
  { href: "#skills", key: "skills",},
  { href: "#contact", key: "contact" },
] as const;

export function SiteNavigation() {
  const locale = useLocale();
  const t = useTranslations("Navigation");
  const [isOpen, setIsOpen] = useState(false);

  const menuId = useId();
  const buttonRef = useRef<HTMLButtonElement>(null);

  function closeMenu() {
    setIsOpen(false);
  }

  return (
    <div
        className="relative justify-self-end lg:justify-self-center"
        onKeyDown={(event) => {
            if (event.key === "Escape" && isOpen) {
                closeMenu();
                buttonRef.current?.focus();
            }
        }}
    >
      {/* Mobile menu trigger */}
      <Button
        ref={buttonRef}
        type="button"
        variant="outline"
        size="icon"
        className="size-10 lg:hidden"
        aria-label={t("menu")}
        aria-expanded={isOpen}
        aria-controls={menuId}
        onClick={() => setIsOpen((previous) => !previous)}
      >
        {isOpen ? <X size={20} aria-hidden="true" />: <Menu size={20} aria-hidden="true" />}
      </Button>

      {/* Navigation links */}
      <nav
        id={menuId}
        aria-label={t("label")}
        className={cn(
            "absolute inset-e-0 top-full z-50 mt-2 w-48","flex-col gap-1 rounded-xl border",
            "border-border bg-popover p-2 shadow-lg","lg:static lg:mt-0 lg:flex lg:w-auto",
            "lg:flex-row lg:items-center lg:gap-1 xl:gap-4","lg:border-0 lg:bg-transparent lg:p-0 lg:shadow-none",
            isOpen ? "flex" : "hidden",
        )}
      >
        {navigationItems.map((item) => (
            <a key={item.key} href={`/${locale}${item.href}`} onClick={closeMenu}
                className="rounded-lg px-3 py-2 text-sm font-medium text-muted-foreground
                transition-colors hover:bg-accent hover:text-primary focus-visible:outline-2 focus-visible:outline-ring"
            >
                {t(item.key)}
            </a>
        ))}

        <a href="https://github.com/MojiShah" target="_blank" rel="noopener noreferrer" onClick={closeMenu}
            className="flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium text-muted-foreground
            transition-colors hover:bg-accent hover:text-primary focus-visible:outline-2 focus-visible:outline-ring"
        >
          {t("github")} <ArrowUpRight size={14} aria-hidden="true"/>
        </a>
      </nav>
    </div>
  );
}
