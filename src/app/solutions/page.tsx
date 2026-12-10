import type { Metadata } from "next";
import { SolutionsPage } from "@/components/solutions/SolutionsPage";
import { site } from "@/data/site";

export const metadata: Metadata = {
  title: `Solutions | ${site.name}`,
  description: "Product engineering solutions for web, mobile, cloud and AI products from QUB AI.",
  alternates: { canonical: "/solutions" },
  openGraph: {
    title: `Solutions | ${site.name}`,
    description: "Product engineering solutions for web, mobile, cloud and AI products from QUB AI.",
    type: "website",
    url: "/solutions",
    siteName: site.name,
  },
};

export default function Page() {
  return <SolutionsPage />;
}
