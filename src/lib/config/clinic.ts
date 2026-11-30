export const clinic = {
  name: {
    ar: "عيادة الابتسامة",
    en: "Smile Clinic",
  },
  phone: "+1 202-555-0142",
  timeZone: "Asia/Damascus",
  locales: ["ar", "en"],
  defaultLocale: "ar",
  direction: {
    ar: "rtl",
    en: "ltr",
  },
} as const;

export type ClinicLocale = (typeof clinic.locales)[number];
