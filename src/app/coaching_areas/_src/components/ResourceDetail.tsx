import { motion } from "framer-motion";
import { ChevronLeft, BookOpenCheck } from "lucide-react";
import { icons } from "lucide-react";
import type { AreaResources } from "@/data/resourcesContent";
import { useTranslation } from "react-i18next";
import { useTranslatedContent } from "@/hooks/useTranslatedContent";

interface Props {
  areaId: string;
  resourceType: "tips" | "quotes" | "ebooks";
  resources: AreaResources;
  onBack: () => void;
}

const ResourceDetail = ({ areaId, resourceType, resources: originalResources, onBack }: Props) => {
  const { t } = useTranslation();
  const { getTranslatedResource } = useTranslatedContent();
  const resources: AreaResources = getTranslatedResource(areaId, originalResources);

  const titles = { 
    tips: t("common.tips.title", { defaultValue: t("common.tips", { defaultValue: "Tips" }) }), 
    quotes: t("common.quotes.title", { defaultValue: t("common.quotes", { defaultValue: "Quotes" }) }), 
    ebooks: t("common.ebooks.title", { defaultValue: t("common.ebooks", { defaultValue: "Ebooks" }) }) 
  };

  return (
    <motion.div
      initial={{ opacity: 0, x: 40 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -40 }}
      transition={{ duration: 0.3 }}
      className="flex flex-col gap-5"
    >
      {/* Header */}
      <div className="flex items-center gap-3">
        <button
          onClick={onBack}
          className="flex h-9 w-9 sm:h-10 sm:w-10 items-center justify-center rounded-xl bg-card coaching-card-shadow transition-all hover:coaching-card-shadow-hover shrink-0"
          title={t("common.back", "Back")}
        >
          <ChevronLeft className="h-5 w-5 text-foreground" />
        </button>
        <h1 className="text-xl sm:text-2xl font-bold text-foreground truncate">{titles[resourceType]}</h1>
      </div>

      {/* Tips */}
      {resourceType === "tips" && (
        <div className="flex flex-col gap-2.5 sm:gap-3">
          {resources.tips.map((tip, i) => {
            const IconComp = icons[tip.icon as keyof typeof icons];
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.03, duration: 0.2 }}
                className="flex items-start gap-3 sm:gap-4 rounded-2xl bg-card p-3.5 sm:p-4 coaching-card-shadow border border-border/40"
              >
                <div className="flex h-11 w-11 sm:h-14 sm:w-14 shrink-0 items-center justify-center rounded-xl bg-primary/10">
                  {IconComp ? (
                    <IconComp className="h-5 w-5 sm:h-7 sm:w-7 text-primary" strokeWidth={1.8} />
                  ) : (
                    <span className="text-lg sm:text-xl">💡</span>
                  )}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-xs sm:text-sm font-bold text-foreground leading-snug">{tip.title}</p>
                  <p className="mt-1 text-[11px] sm:text-xs leading-relaxed text-muted-foreground">{tip.description}</p>
                </div>
              </motion.div>
            );
          })}
        </div>
      )}

      {/* Quotes */}
      {resourceType === "quotes" && (
        <div className="flex flex-col gap-2.5 sm:gap-3">
          {resources.quotes.map((q, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.03, duration: 0.2 }}
              className="rounded-2xl bg-card p-4 sm:p-5 coaching-card-shadow border border-border/40"
              style={{
                borderLeft: `4px solid ${q.borderColor}`,
                backgroundColor: q.bgColor,
              }}
            >
              <p className="text-xs sm:text-sm italic leading-relaxed text-foreground">
                &ldquo;{q.text}&rdquo;
              </p>
              <p className="mt-2.5 sm:mt-3 text-right text-[11px] sm:text-xs font-semibold" style={{ color: q.borderColor }}>
                – {q.author}
              </p>
            </motion.div>
          ))}
        </div>
      )}

      {/* Ebooks */}
      {resourceType === "ebooks" && (
        <div className="flex flex-col gap-2.5 sm:gap-3">
          {resources.ebooks.map((book, i) => {
            const cardContent = (
              <>
                <div className="flex h-11 w-11 sm:h-14 sm:w-14 shrink-0 items-center justify-center rounded-xl bg-primary/10">
                  <BookOpenCheck className="h-5 w-5 sm:h-7 sm:w-7 text-primary" strokeWidth={1.8} />
                </div>
                <div className="flex-1 min-w-0 pr-1">
                  <p className="text-xs sm:text-sm font-bold text-foreground leading-snug line-clamp-2">{book.title}</p>
                  <p className="mt-1 text-[11px] sm:text-xs font-semibold text-primary truncate">– {t("common.by", { defaultValue: "by" })} {book.author}</p>
                </div>
                <span className="shrink-0 text-[11px] sm:text-xs font-semibold text-primary whitespace-nowrap bg-primary/10 px-2 py-1 rounded-lg">{t("common.readNow", { defaultValue: "Read Now" })} →</span>
              </>
            );

            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.03, duration: 0.2 }}
              >
                {book.url ? (
                  <a
                    href={book.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex w-full items-center gap-3 sm:gap-4 rounded-2xl bg-card p-3.5 sm:p-4 coaching-card-shadow transition-all hover:coaching-card-shadow-hover hover:scale-[1.01] active:scale-[0.99] cursor-pointer text-left border border-border/40"
                  >
                    {cardContent}
                  </a>
                ) : (
                  <button
                    type="button"
                    className="flex w-full items-center gap-3 sm:gap-4 rounded-2xl bg-card p-3.5 sm:p-4 coaching-card-shadow transition-all hover:coaching-card-shadow-hover hover:scale-[1.01] active:scale-[0.99] cursor-pointer text-left border border-border/40"
                  >
                    {cardContent}
                  </button>
                )}
              </motion.div>
            );
          })}
        </div>
      )}
    </motion.div>
  );
};

export default ResourceDetail;
