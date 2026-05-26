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
    icon: <Ticket className="w-5 h-5" />,
    image:
      "https://images.unsplash.com/photo-1590418606746-018840f9cd0f?w=400&q=80",
    imageAlt: "Zoo entrance with ticketing area",
  },
  {
    title: "Exhibits",
    description:
      "Wander through immersive habitats designed to bring you face-to-face with wildlife from around the world.",
    icon: <Eye className="w-5 h-5" />,
    image:
      "https://images.unsplash.com/photo-1503918756811-975bd3397178?w=400&q=80",
    imageAlt: "Immersive zoo exhibit with wildlife",
  },
  {
    title: "Giraffe Feeding",
    description:
      "Our signature experience — hand-feed a giraffe and create a memory that lasts a lifetime.",
    icon: <Hand className="w-5 h-5" />,
    image:
      "https://images.unsplash.com/photo-1547721064-da6cfb341d50?w=400&q=80",
    imageAlt: "Giraffe close-up during feeding experience",
  },
  {
    title: "Conservation Storytelling",
    description:
      "Discover how your visit directly supports species survival through interpretive signage and keeper talks.",
    icon: <BookOpen className="w-5 h-5" />,
    image:
      "https://images.unsplash.com/photo-1544985361-b420d7a77043?w=400&q=80",
    imageAlt: "Nature and conservation storytelling",
  },
  {
    title: "Food & Retail",
    description:
      "Refuel at themed dining spots and find mission-aligned gifts that extend your zoo story home.",
    icon: <UtensilsCrossed className="w-5 h-5" />,
    image:
      "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=400&q=80",
    imageAlt: "Themed dining and food area",
  },
  {
    title: "Events",
    description:
      "From evening galas to family festivals, special events deepen your connection to the zoo community.",
    icon: <Calendar className="w-5 h-5" />,
    image:
      "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=400&q=80",
    imageAlt: "Special event at the zoo",
  },
  {
    title: "Educational Moments",
    description:
      "Every visit plants seeds of conservation awareness through interactive programs and spontaneous learning.",
    icon: <GraduationCap className="w-5 h-5" />,
    image:
      "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=400&q=80",
    imageAlt: "Educational learning moment",
  },
];

export function JourneyTrailMap() {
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
      {/* Winding Trail SVG */}
      <div className="relative w-full overflow-x-auto pb-2">
        <svg
          viewBox="0 0 700 120"
          className="w-full min-w-[500px] h-auto"
          aria-label="Journey trail path showing 7 stops"
          role="img"
        >
          {/* Winding path - quadratic Bézier passing through all 7 stop points */}
          <path
            d="M 50 60 Q 100 25 150 40 Q 200 55 250 75 Q 300 95 350 80 Q 400 65 450 45 Q 500 25 550 40 Q 600 55 650 60"
            fill="none"
            stroke="#d1d7c7"
            strokeWidth="4"
            strokeLinecap="round"
            strokeDasharray="8 4"
          />

          {/* Progress path overlay */}
          <path
            d="M 50 60 Q 100 25 150 40 Q 200 55 250 75 Q 300 95 350 80 Q 400 65 450 45 Q 500 25 550 40 Q 600 55 650 60"
            fill="none"
            stroke="#6b7d56"
            strokeWidth="4"
            strokeLinecap="round"
            strokeDasharray={`${(currentStep / (journeySteps.length - 1)) * 100}% 1000%`}
          />

          {/* Stop markers */}
          {journeySteps.map((_, i) => {
            // Exact positions matching the quadratic Bézier path endpoints
            // Path: M 50,60 Q ... 150,40 Q ... 250,75 Q ... 350,80 Q ... 450,45 Q ... 550,40 Q ... 650,60
            const positions = [
              { x: 50, y: 60 },
              { x: 150, y: 40 },
              { x: 250, y: 75 },
              { x: 350, y: 80 },
              { x: 450, y: 45 },
              { x: 550, y: 40 },
              { x: 650, y: 60 },
            ];
            
            const { x, y } = positions[i];

            const isCompleted = i < currentStep;
            const isActive = i === currentStep;
            const isFuture = i > currentStep;

            return (
              <g key={i}>
                {/* Outer ring for active */}
                {isActive && (
                  <circle
                    cx={x}
                    cy={y}
                    r="18"
                    fill="none"
                    stroke="#e8863a"
                    strokeWidth="2"
                    opacity="0.4"
                  />
                )}
                {/* Main dot */}
                <circle
                  cx={x}
                  cy={y}
                  r={isActive ? 14 : 10}
                  fill={
                    isActive
                      ? "#d4722a"
                      : isCompleted
                        ? "#6b7d56"
                        : "#f6f7f4"
                  }
                  stroke={
                    isActive
                      ? "#d4722a"
                      : isCompleted
                        ? "#6b7d56"
                        : "#adb89e"
                  }
                  strokeWidth="2"
                  className="cursor-pointer transition-all duration-300"
                  onClick={() => setCurrentStep(i)}
                  role="button"
                  tabIndex={0}
                  aria-label={`Go to step ${i + 1}: ${journeySteps[i].title}`}
                />
                {/* Checkmark for completed */}
                {isCompleted && (
                  <text
                    x={x}
                    y={y + 4}
                    textAnchor="middle"
                    fill="white"
                    fontSize="10"
                    fontWeight="bold"
                  >
                    ✓
                  </text>
                )}
                {/* Step number for active/future */}
                {(isActive || isFuture) && (
                  <text
                    x={x}
                    y={y + 4}
                    textAnchor="middle"
                    fill={isActive ? "white" : "#6b7d56"}
                    fontSize={isActive ? "11" : "9"}
                    fontWeight="bold"
                  >
                    {i + 1}
                  </text>
                )}
              </g>
            );
          })}
        </svg>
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
