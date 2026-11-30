import { hasLocale } from "next-intl";
import { getRequestConfig } from "next-intl/server";
import { clinic, type ClinicLocale } from "@/lib/config/clinic";

const catalogs = {
  ar: () => import("../../messages/ar.json"),
  en: () => import("../../messages/en.json"),
} satisfies Record<ClinicLocale, () => Promise<unknown>>;

export default getRequestConfig(async ({ requestLocale }) => {
  const requested = await requestLocale;
  const locale = hasLocale(clinic.locales, requested)
    ? requested
    : clinic.defaultLocale;

  return {
    locale,
    messages: (await catalogs[locale]()).default,
    timeZone: clinic.timeZone,
  };
});
