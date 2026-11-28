import { useState, useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, ChevronLeft } from "lucide-react";
import { handleExit } from "@/lib/navigation";
import { coachingAreas, type CoachingArea, type Exercise } from "@/data/coachingAreas";
import { exerciseTemplates, exerciseTitleToTemplateId, specialExercises } from "@/data/exerciseTemplates";
import { selfCareQuiz, selfCareCheckin } from "@/data/wellnessExercises";
import { learnContent } from "@/data/learnContent";
import { resourcesContent } from "@/data/resourcesContent";
import CoachingAreaCard from "@/components/CoachingAreaCard";
import CoachingAreaDetail from "@/components/CoachingAreaDetail";
import ExerciseDetail from "@/components/ExerciseDetail";
import LearnDetail from "@/components/LearnDetail";
import ResourceDetail from "@/components/ResourceDetail";
import SelfCareQuizExercise from "@/components/SelfCareQuizExercise";
import SelfCareCheckinExercise from "@/components/SelfCareCheckinExercise";
import WeeklySuccessPlannerExercise from "@/components/WeeklySuccessPlannerExercise";
import StopProcrastinatingExercise from "@/components/StopProcrastinatingExercise";
import GetMotivatedExercise from "@/components/GetMotivatedExercise";
import IntuitionExercise from "@/components/IntuitionExercise";
import LoveAndLoatheExercise from "@/components/LoveAndLoatheExercise";
import DiscoverYourselfExercise from "@/components/DiscoverYourselfExercise";
import GratitudeDiaryExercise from "@/components/GratitudeDiaryExercise";
import WackyWildGoalExercise from "@/components/WackyWildGoalExercise";
import BigRocksExercise from "@/components/BigRocksExercise";
import RockingChairExercise from "@/components/RockingChairExercise";
import SmartGoalsExercise from "@/components/SmartGoalsExercise";
import { useTranslation } from "react-i18next";
import { useRouter, useParams, useSearchParams } from "next/navigation";
import { addResourceBundle } from "../i18n";

const slugify = (text: string) => text.toLowerCase().replace(/\s+/g, '_').replace(/[^\w-]+/g, '');

const Index = () => {
  const { t, i18n } = useTranslation();
  const params = useParams();
  const searchParams = useSearchParams();
  const router = useRouter();

  // Ensure active language is synced with URL search params (e.g. ?lang=bg)
  useEffect(() => {
    const lang = searchParams.get("lang");
    if (lang && lang.toLowerCase() !== "en") {
      const code = lang.toLowerCase().split("-")[0];
      if (i18n.language !== code) {
        import(`../i18n/locales/${code}.json`)
          .then((translation) => {
            addResourceBundle(code, translation.default);
            i18n.changeLanguage(code);
          })
          .catch((err) => console.error("Dynamic lang switch failed", err));
      }
    } else if (!lang && i18n.language !== "en") {
      i18n.changeLanguage("en");
    }
  }, [searchParams, i18n]);

  const slug = (params.slug as string[]) || [];
  
  // Parse Next.js slug array into old variables
  let areaId: string | undefined;
  let exerciseSlug: string | undefined;
  let learnIndex: string | undefined;
  let resourceType: string | undefined;

  if (slug.length >= 1) areaId = slug[0];
  if (slug.length === 2 && slug[1] !== "learn" && slug[1] !== "resource") exerciseSlug = slug[1];
  if (slug.length === 3 && slug[1] === "learn") learnIndex = slug[2];
  if (slug.length === 3 && slug[1] === "resource") resourceType = slug[2];

  // Derive selected states from URL
  const selectedArea = areaId ? coachingAreas.find(a => a.id === areaId) || null : null;
  
  const selectedExercise = (selectedArea && exerciseSlug) 
    ? selectedArea.exercises.find(e => slugify(e.title) === exerciseSlug) || null
    : null;

  const selectedLearn = (areaId && learnIndex) ? { areaId, index: parseInt(learnIndex) } : null;
  const selectedResource = (areaId && resourceType) ? { areaId, type: resourceType as any } : null;

  // Helper to preserve URL search query parameters (such as lang=bg)
  const navigateWithQuery = (path: string) => {
    if (typeof window !== "undefined") {
      const search = window.location.search;
      router.push(search ? `${path}${search}` : path);
    } else {
      router.push(path);
    }
  };

  const handleAreaClick = (area: CoachingArea) => {
    navigateWithQuery(`/coaching_areas/${area.id}`);
  };

  const handleExerciseClick = (exercise: Exercise) => {
    if (selectedArea) {
      navigateWithQuery(`/coaching_areas/${selectedArea.id}/${slugify(exercise.title)}`);
    }
  };

  const handleLearnClick = (areaId: string, lIdx: number) => {
    navigateWithQuery(`/coaching_areas/${areaId}/learn/${lIdx}`);
  };

  const handleResourceClick = (areaId: string, rType: "tips" | "quotes" | "ebooks") => {
    navigateWithQuery(`/coaching_areas/${areaId}/resource/${rType}`);
  };

  const handleBack = () => {
    if (exerciseSlug || learnIndex || resourceType) {
      if (typeof window !== "undefined" && window.history.length > 1) {
        window.history.back();
      } else {
        navigateWithQuery(`/coaching_areas/${areaId}`);
      }
    } else if (areaId) {
      if (typeof window !== "undefined" && window.history.length > 1) {
        window.history.back();
      } else {
        navigateWithQuery("/coaching_areas/");
      }
    } else {
      handleExit();
    }
  };

  const specialType = selectedExercise ? specialExercises[selectedExercise.title] : null;

  const activeTemplate = selectedExercise && !specialType
    ? exerciseTemplates[exerciseTitleToTemplateId[selectedExercise.title]]
    : null;

  const activeLearnArticle = selectedLearn
    ? learnContent[selectedLearn.areaId]?.[selectedLearn.index]
    : null;

  const activeResources = selectedResource
    ? resourcesContent[selectedResource.areaId]
    : null;

  // Verification: If the translation key hasn't loaded, show a fallback
  const coachingAreasTitle = i18n.exists("common.coachingAreas") ? t("common.coachingAreas") : "Coaching Areas";
  const whatInterestsYouSub = i18n.exists("common.whatInterestsYou") ? t("common.whatInterestsYou") : "What coaching focus interests you?";

  return (
    <div className="min-h-screen bg-background">
      <div className="mx-auto max-w-lg px-3 py-4 sm:px-6 sm:py-6 sm:max-w-2xl">
        <AnimatePresence mode="wait">
          {selectedExercise && specialType === "quiz" ? (
            <SelfCareQuizExercise
              key="self-care-quiz"
              template={selfCareQuiz}
              onBack={handleBack}
            />
          ) : selectedExercise && specialType === "checkin" ? (
            <SelfCareCheckinExercise
              key="self-care-checkin"
              template={selfCareCheckin}
              onBack={handleBack}
            />
          ) : selectedExercise && specialType === "planner" ? (
            <WeeklySuccessPlannerExercise
              key="weekly-planner"
              onBack={handleBack}
            />
          ) : selectedExercise && specialType === "procrastinating" ? (
            <StopProcrastinatingExercise
              key="stop-procrastinating"
              onBack={handleBack}
            />
          ) : selectedExercise && specialType === "get-motivated" ? (
            <GetMotivatedExercise
              key="get-motivated"
              onBack={handleBack}
            />
          ) : selectedExercise && specialType === "intuition" ? (
            <IntuitionExercise
              key="intuition"
              onBack={handleBack}
            />
          ) : selectedExercise && specialType === "love-loathe" ? (
            <LoveAndLoatheExercise
              key="love-loathe"
              onBack={handleBack}
            />
          ) : selectedExercise && specialType === "discover-yourself" ? (
            <DiscoverYourselfExercise
              key="discover-yourself"
              onBack={handleBack}
            />
          ) : selectedExercise && specialType === "gratitude-diary" ? (
            <GratitudeDiaryExercise
              key="gratitude-diary"
              onBack={handleBack}
            />
          ) : selectedExercise && specialType === "wacky-wild-goal" ? (
            <WackyWildGoalExercise
              key="wacky-wild-goal"
              onBack={handleBack}
            />
          ) : selectedExercise && specialType === "big-rocks" ? (
            <BigRocksExercise
              key="big-rocks"
              onBack={handleBack}
            />
          ) : selectedExercise && specialType === "rocking-chair" ? (
            <RockingChairExercise
              key="rocking-chair"
              onBack={handleBack}
            />
          ) : selectedExercise && specialType === "smart-goals" ? (
            <SmartGoalsExercise
              key="smart-goals"
              onBack={handleBack}
            />
          ) : activeTemplate && selectedExercise ? (
            <ExerciseDetail
              key={activeTemplate.id}
              template={activeTemplate}
              onBack={handleBack}
              coachingAreaId={selectedArea?.id}
              exerciseId={activeTemplate.id}
            />
          ) : activeLearnArticle && selectedLearn ? (
            <LearnDetail
              key={activeLearnArticle.id}
              article={activeLearnArticle}
              areaId={selectedLearn.areaId}
              index={selectedLearn.index}
              onBack={handleBack}
            />
          ) : activeResources && selectedResource ? (
            <ResourceDetail
              key={`${selectedResource.areaId}-${selectedResource.type}`}
              areaId={selectedResource.areaId}
              resourceType={selectedResource.type}
              resources={activeResources}
              onBack={handleBack}
            />
          ) : selectedArea ? (
            <CoachingAreaDetail
              key={selectedArea.id}
              area={selectedArea}
              onBack={handleBack}
              onExerciseClick={handleExerciseClick}
              onLearnClick={handleLearnClick}
              onResourceClick={handleResourceClick}
            />
          ) : (
            <motion.div
              key="grid"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0, x: -40 }}
              transition={{ duration: 0.25 }}
            >
              <div className="relative flex items-center justify-between mb-4 sm:mb-8 px-1 sm:px-2" dir="ltr">
                <button
                  onClick={handleBack}
                  className="flex h-9 w-9 sm:h-10 sm:w-10 items-center justify-center rounded-xl bg-card coaching-card-shadow transition-all hover:coaching-card-shadow-hover border border-border/50 shrink-0"
                  title={t("common.back", "Back")}
                >
                  <ChevronLeft className="h-5 w-5 text-foreground" />
                </button>
                <h1 className="text-xl sm:text-2xl font-bold text-slate-900 flex-1 text-center pr-9 sm:pr-10">{coachingAreasTitle}</h1>
              </div>
              
              <p className="mb-5 sm:mb-8 text-center text-xs sm:text-sm font-medium text-slate-500">
                {whatInterestsYouSub}
              </p>
              <div className="grid grid-cols-3 sm:grid-cols-4 gap-2.5 sm:gap-4">
                {coachingAreas.map((area, i) => (
                  <CoachingAreaCard
                    key={area.id}
                    area={area}
                    index={i}
                    onClick={() => handleAreaClick(area)}
                  />
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default Index;
