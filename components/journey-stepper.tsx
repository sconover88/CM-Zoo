"use client";

import { useState } from "react";
import Image from "next/image";
import {
  Ticket,
  Eye,
  Hand,
  BookOpen,
  UtensilsCrossed,
  Calendar,
  GraduationCap,
  Check,
} from "lucide-react";
import { cn } from "@/lib/utils";

interface JourneyStep {
  title: string;
  description: string;
  icon: React.ReactNode;
  image: string;
  imageAlt: string;
}

const journeySteps: JourneyStep[] = [
  {
    title: "Ticketing",
    description:
      "Your adventure begins at the gate. Seamless digital and in-person ticketing gets you into the zoo quickly so the wonder can start.",
    icon: <Ticket className="w-4 h-4" />,
    image:
      "https://images.unsplash.com/photo-1590418606746-018840f9cd0f?w=400&q=80",
    imageAlt: "Zoo entrance with ticketing area",
  },
  {
    title: "Exhibits",
    description:
      "Wander through immersive habitats designed to bring you face-to-face with wildlife from around the world.",
    icon: <Eye className="w-4 h-4" />,
    image:
      "https://images.unsplash.com/photo-1503918756811-975bd3397178?w=400&q=80",
    imageAlt: "Immersive zoo exhibit with wildlife",
  },
  {
    title: "Giraffe Feeding",
    description:
      "Our signature experience — hand-feed a giraffe and create a memory that lasts a lifetime.",
    icon: <Hand className="w-4 h-4" />,
    image:
      "https://images.unsplash.com/photo-1547721064-da6cfb341d50?w=400&q=80",
    imageAlt: "Giraffe close-up during feeding experience",
  },
  {
    title: "Conservation Storytelling",
    description:
      "Discover how your visit directly supports species survival through interpretive signage and keeper talks.",
    icon: <BookOpen className="w-4 h-4" />,
    image:
      "https://images.unsplash.com/photo-1544985361-b420d7a77043?w=400&q=80",
    imageAlt: "Nature and conservation storytelling",
  },
  {
    title: "Food & Retail",
    description:
      "Refuel at themed dining spots and find mission-aligned gifts that extend your zoo story home.",
    icon: <UtensilsCrossed className="w-4 h-4" />,
    image:
      "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=400&q=80",
    imageAlt: "Themed dining and food area",
  },
  {
    title: "Events",
    description:
      "From evening galas to family festivals, special events deepen your connection to the zoo community.",
    icon: <Calendar className="w-4 h-4" />,
    image:
      "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=400&q=80",
    imageAlt: "Special event at the zoo",
  },
  {
    title: "Educational Moments",
    description:
      "Every visit plants seeds of conservation awareness through interactive programs and spontaneous learning.",
    icon: <GraduationCap className="w-4 h-4" />,
    image:
      "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=400&q=80",
    imageAlt: "Educational learning moment",
  },
];

export function JourneyStepper() {
  const [currentStep, setCurrentStep] = useState(0);

  const handleNext = () => {
    if (currentStep < journeySteps.length - 1) {
      setCurrentStep(currentStep + 1);
    }
  };

  const handleBack = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  };

  const isLastStep = currentStep === journeySteps.length - 1;
  const step = journeySteps[currentStep];

  return (
    <div className="w-full space-y-6">
      {/* Horizontal stepper */}
      <div className="relative w-full overflow-x-auto pb-2">
        <div className="flex items-center justify-between min-w-[500px] px-4">
          {journeySteps.map((s, i) => {
            const isCompleted = i < currentStep;
            const isActive = i === currentStep;

            return (
              <div key={i} className="flex items-center flex-1 last:flex-none">
                {/* Node */}
                <button
                  onClick={() => setCurrentStep(i)}
                  className={cn(
                    "relative flex items-center justify-center rounded-full transition-all duration-300 shrink-0",
                    isActive
                      ? "w-11 h-11 bg-brand-orange-500 text-white shadow-md ring-2 ring-brand-orange-400/30 ring-offset-2"
                      : isCompleted
                        ? "w-9 h-9 bg-brand-sage-500 text-white"
                        : "w-9 h-9 bg-brand-cream-100 text-brand-sage-400 border-2 border-brand-sage-200"
                  )}
                  aria-label={`Step ${i + 1}: ${s.title}${isCompleted ? " (completed)" : isActive ? " (current)" : ""}`}
                  aria-current={isActive ? "step" : undefined}
                >
                  {isCompleted ? (
                    <Check className="w-4 h-4" />
                  ) : (
                    <span className={cn(isActive && "scale-110")}>
                      {s.icon}
                    </span>
                  )}
                </button>

                {/* Connector line */}
                {i < journeySteps.length - 1 && (
                  <div className="flex-1 h-0.5 mx-1">
                    <div
                      className={cn(
                        "h-full rounded-full transition-colors duration-300",
                        i < currentStep
                          ? "bg-brand-sage-500"
                          : "bg-brand-sage-200"
                      )}
                    />
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Step labels (visible on md+) */}
        <div className="hidden md:flex items-start justify-between min-w-[500px] px-4 mt-2">
          {journeySteps.map((s, i) => {
            const isActive = i === currentStep;
            return (
              <div
                key={i}
                className={cn(
                  "flex-1 last:flex-none text-center",
                  i < journeySteps.length - 1 ? "pr-1" : ""
                )}
              >
                <span
                  className={cn(
                    "text-[10px] leading-tight block",
                    isActive
                      ? "font-semibold text-brand-orange-500"
                      : "text-brand-brown-700/60"
                  )}
                >
                  {s.title}
                </span>
              </div>
            );
          })}
        </div>
      </div>

      {/* Current step content */}
      <div
        key={currentStep}
        className="flex flex-col md:flex-row items-center gap-6 animate-layer-entrance opacity-0"
        style={{ animationDuration: "300ms" }}
      >
        {/* Step image */}
        <div className="relative w-full md:w-48 h-36 md:h-36 overflow-hidden shadow-md shrink-0">
          <Image
            src={step.image}
            alt={step.imageAlt}
            fill
            sizes="(max-width: 768px) 100vw, 192px"
            className="object-cover"
          />
        </div>

        {/* Step info */}
        <div className="flex-1 space-y-2 text-center md:text-left">
          <div className="flex items-center justify-center md:justify-start gap-2">
            <span className="text-brand-orange-500">{step.icon}</span>
            <h4 className="font-serif text-lg font-bold text-brand-brown-900">
              {step.title}
            </h4>
          </div>
          <p className="text-sm leading-relaxed text-brand-brown-700">
            {step.description}
          </p>
        </div>
      </div>

      {/* Navigation */}
      <div className="flex items-center justify-between pt-2">
        <button
          onClick={handleBack}
          disabled={currentStep === 0}
          className={cn(
            "text-sm font-medium transition-colors",
            currentStep === 0
              ? "text-brand-sage-300 cursor-not-allowed"
              : "text-brand-brown-700 hover:text-brand-orange-500"
          )}
          aria-label="Go to previous step"
        >
          ← Back
        </button>

        {/* Step indicator */}
        <span className="text-xs text-brand-brown-700/60">
          {currentStep + 1} of {journeySteps.length}
        </span>

        <button
          onClick={handleNext}
          disabled={isLastStep}
          className={cn(
            "px-4 py-2 text-sm font-semibold transition-all",
            isLastStep
              ? "bg-brand-sage-500 text-white cursor-default"
              : "bg-brand-orange-500 text-white hover:bg-brand-orange-600 shadow-sm"
          )}
          aria-label={
            isLastStep ? "Journey complete" : "Continue to next step"
          }
        >
          {isLastStep ? "Complete your journey ✓" : "Continue your journey →"}
        </button>
      </div>
    </div>
  );
}
