import { motion } from "framer-motion";
import { icons } from "lucide-react";
import type { CoachingArea } from "@/data/coachingAreas";
import { useTranslation } from "react-i18next";

interface Props {
  area: CoachingArea;
  index: number;
  onClick: (area: CoachingArea) => void;
}

const CoachingAreaCard = ({ area, index, onClick }: Props) => {
  const { t } = useTranslation();
  const IconComponent = icons[area.lucideIcon as keyof typeof icons];
  const areaName = t(`coaching.${area.id}.name`, { defaultValue: area.name });

  return (
    <motion.button
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.02, duration: 0.25, ease: "easeOut" }}
      whileHover={{ y: -3, scale: 1.02 }}
      whileTap={{ scale: 0.96 }}
      onClick={() => onClick(area)}
      className={`group relative flex flex-col items-center justify-center gap-2.5 rounded-2xl p-3.5 sm:p-5 coaching-card-shadow transition-all duration-200 hover:coaching-card-shadow-hover border border-black/5 ${area.bgColor}`}
    >
      <div className="flex h-12 w-12 sm:h-16 sm:w-16 items-center justify-center overflow-hidden rounded-xl bg-white/70 backdrop-blur-xs shadow-xs transition-transform duration-200 group-hover:scale-105">
        {IconComponent ? (
          <IconComponent className={`h-6 w-6 sm:h-9 sm:w-9 transition-transform duration-200 ${area.iconColor}`} strokeWidth={1.8} />
        ) : (
          <img
            src={typeof area.image === 'object' && area.image && 'src' in (area.image as unknown as Record<string, unknown>)
              ? String((area.image as unknown as Record<string, unknown>).src)
              : String(area.image || "")}
            alt={areaName}
            width={64}
            height={64}
            loading="eager"
            decoding="async"
            className="h-full w-full object-contain transition-transform duration-200"
          />
        )}
      </div>
      <span className="text-xs sm:text-sm font-semibold text-foreground text-center line-clamp-2 leading-tight">
        {areaName}
      </span>
    </motion.button>
  );
};

export default CoachingAreaCard;
