"use client";

import { useSyncExternalStore } from "react";
import { Monitor, Moon, Sun } from "lucide-react";

import { useTranslations } from "next-intl";

import { useTheme } from "next-themes";

import { Button } from "@/components/ui/button";

const themeOptions = [
    { value: "light", icon: Sun },
    { value: "dark", icon: Moon },
    { value: "system", icon: Monitor },
] as const;

function subscribe() {
    return () => { };
}

export function ThemeSwitcher() {
    const t = useTranslations("Theme");
    const { theme, setTheme } = useTheme();

    const mounted = useSyncExternalStore(
        subscribe,
        () => true,
        () => false,
    );

    return (
        <div
            role="group"
            aria-label={t("label")}
            className="inline-flex items-center gap-1 rounded-xl border border-border bg-card p-1"
        >
            {themeOptions.map(({ value, icon: Icon }) => {
                const isActive = mounted && theme === value;
                return(
                    <Button
                        key={value}
                        type="button"
                        variant={isActive ? "default" : "ghost"}
                        size="icon"
                        disabled={!mounted}
                        onClick={() => setTheme(value)}
                        aria-label={t(value)}
                        aria-pressed={isActive}
                        title={t(value)}
                        className="size-9 rounded-lg"
                    >
                        <Icon size={18} aria-hidden="true" />
                    </Button>
                )
            })}

        </div>
    )
}