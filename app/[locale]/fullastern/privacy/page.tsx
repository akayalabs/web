import { setRequestLocale } from "next-intl/server";
import { buildMetadata, BreadcrumbSchema } from "@/lib/seo";
import { AppInfoPage } from "@/components/app-info-page";

const PATHNAME = "/fullastern/privacy";
const NAMESPACE = "fullastern.privacy";
const SECTIONS = ["who", "stored", "ads", "purchases", "choices", "children", "changes", "contact"] as const;

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  return buildMetadata({ locale, pathname: PATHNAME, titleKey: `${NAMESPACE}.title`, page: "fullastern_privacy" });
}

export default async function FullAsternPrivacyPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  return (
    <>
      <BreadcrumbSchema locale={locale} trail={[{ pathname: PATHNAME, titleKey: `${NAMESPACE}.title` }]} />
      <AppInfoPage namespace={NAMESPACE} sections={SECTIONS} />
    </>
  );
}
