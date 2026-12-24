import { setRequestLocale } from "next-intl/server";
import { buildMetadata, BreadcrumbSchema } from "@/lib/seo";
import { AppInfoPage } from "@/components/app-info-page";

const PATHNAME = "/fullastern/support";
const NAMESPACE = "fullastern.support";
const SECTIONS = ["contact", "progress", "purchases", "ads", "speed", "sound"] as const;

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  return buildMetadata({ locale, pathname: PATHNAME, titleKey: `${NAMESPACE}.title`, page: "fullastern_support" });
}

export default async function FullAsternSupportPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  return (
    <>
      <BreadcrumbSchema locale={locale} trail={[{ pathname: PATHNAME, titleKey: `${NAMESPACE}.title` }]} />
      <AppInfoPage namespace={NAMESPACE} sections={SECTIONS} />
    </>
  );
}
