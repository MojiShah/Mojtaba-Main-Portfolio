import { defineRouting } from "next-intl/routing";

export const routing = defineRouting({
    locales : ["en", "fa", "ar"],
    defaultLocale : "en",
    localePrefix : "always",
    localeDetection : false,
});

export type locale = (typeof routing.locales)[number]