import { uiCopy } from "@/lib/ui";
import { MetricsBlock } from "@/components/metrics";
import {
  jsonLdBreadcrumbList,
  JsonLdScript,
} from "@/components/providers/JsonLdScript";
import { CONFIG } from "@/constants/config";
import { Metadata } from "next";
import { absoluteUrl } from "@/lib/utils";

const title = "Insights";
const description =
  "Gain valuable insights and analytics from Công Hải's portfolio.";

export const metadata: Metadata = {
  title,
  description,
  alternates: {
    canonical: "/insights",
  },
  openGraph: {
    url: "/insights",
    type: "website",
    title: CONFIG.SITE.title,
    description: CONFIG.USER.description,
    countryName: CONFIG.USER.address,
    siteName: CONFIG.SITE.name,
    locale: CONFIG.SITE.locale,
    images: {
      url:
        CONFIG.USER.banner ||
        absoluteUrl(
          `/images?title=${encodeURIComponent(title)}&description=${encodeURIComponent(description)}`,
        ),
      width: 1200,
      height: 630,
      alt: title,
    },
  },
};

const Page = () => {
  return (
    <>
      <JsonLdScript
        data={jsonLdBreadcrumbList([
          {
            name: "Home",
            href: "/",
          },
          {
            name: "Insights",
            href: "/insights",
          },
        ])}
      />

      <MetricsBlock dict={uiCopy.pages.insight} />
    </>
  );
};

export default Page;
