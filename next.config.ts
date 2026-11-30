import type { NextConfig } from "next";
import createNextIntlPlugin from "next-intl/plugin";
import { clinic } from "./src/lib/config/clinic";

const withNextIntl = createNextIntlPlugin();

const nextConfig: NextConfig = {
  agentRules: false,
  async redirects() {
    return [
      {
        source: "/",
        destination: `/${clinic.defaultLocale}`,
        permanent: false,
      },
    ];
  },
};

export default withNextIntl(nextConfig);
