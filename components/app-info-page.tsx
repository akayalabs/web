import { useTranslations } from "next-intl";
import { WordStagger } from "@/components/motion/word-stagger";
import { SceneCurtain } from "@/components/motion/scene-curtain";

// Uygulamaların mağaza için gereken gizlilik ve destek sayfaları aynı iskeleti kullanır:
// başlık, güncelleme tarihi ve çeviri dosyasından gelen bölümler.
export function AppInfoPage({ namespace, sections }: { namespace: string; sections: readonly string[] }) {
  const t = useTranslations(namespace);
  return (
    <SceneCurtain eager as="section" className="px-6 py-24 sm:px-10 sm:py-32 lg:px-16 xl:px-24">
      <div className="mx-auto max-w-[1800px]">
        <WordStagger
          as="h1"
          text={t("title")}
          className="font-display text-5xl tracking-tight sm:text-6xl lg:text-7xl"
        />
        <p className="mt-6 text-sm text-sumi-soft">{t("updated")}</p>
        <div className="mt-14 flex max-w-2xl flex-col gap-10">
          {sections.map((k) => (
            <section key={k}>
              <h2 className="font-display text-2xl text-sumi">{t(`sections.${k}.heading`)}</h2>
              <p className="mt-3 leading-relaxed text-sumi-soft">{t(`sections.${k}.body`)}</p>
            </section>
          ))}
        </div>
      </div>
    </SceneCurtain>
  );
}
