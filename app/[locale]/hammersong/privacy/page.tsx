import { setRequestLocale } from "next-intl/server";
import { buildMetadata, BreadcrumbSchema } from "@/lib/seo";
import { AppInfoPage } from "@/components/app-info-page";

const PATHNAME = "/hammersong/privacy";
const NAMESPACE = "hammersong.privacy";
const SECTIONS = ["who", "stored", "analytics", "purchases", "ads", "choices", "children", "changes", "contact"] as const;

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  return buildMetadata({ locale, pathname: PATHNAME, titleKey: `${NAMESPACE}.title`, page: "hammersong_privacy" });
}

export default async function HammersongPrivacyPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  return (
    <>
      <BreadcrumbSchema locale={locale} trail={[{ pathname: PATHNAME, titleKey: `${NAMESPACE}.title` }]} />
      <AppInfoPage namespace={NAMESPACE} sections={SECTIONS} />
    </>
  );
}
