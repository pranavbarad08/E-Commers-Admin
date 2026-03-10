"use client";

import { useEffect, useState } from "react";

interface AnimatedCounterProps {
  value: number;
  className?: string;
}

export default function AnimatedCounter({ value, className = "" }: AnimatedCounterProps) {
  const [displayValue, setDisplayValue] = useState(value);
  const [isAnimating, setIsAnimating] = useState(false);

  useEffect(() => {
    if (value !== displayValue) {
      setIsAnimating(true);
      
      // Animate the counter
      const duration = 600; // 600ms animation
      const steps = 30;
      const startValue = displayValue;
      const endValue = value;
      let currentStep = 0;

      const timer = setInterval(() => {
        currentStep++;
        if (currentStep >= steps) {
          setDisplayValue(endValue);
          clearInterval(timer);
          setTimeout(() => setIsAnimating(false), 200);
        } else {
          // Easing function for smooth animation
          const progress = currentStep / steps;
          const easeProgress = progress < 0.5 
            ? 2 * progress * progress 
            : 1 - Math.pow(-2 * progress + 2, 2) / 2;
          setDisplayValue(Math.round(startValue + (endValue - startValue) * easeProgress));
        }
      }, duration / steps);

      return () => clearInterval(timer);
    }
  }, [value, displayValue]);

  return (
    <span
      className={`${className} ${
        isAnimating ? "animate-bounce-scale" : ""
      } inline-block transition-all duration-300`}
    >
      {displayValue}
      <style jsx>{`
        @keyframes bounce-scale {
          0% {
            transform: scale(1);
          }
          15% {
            transform: scale(1.25);
          }
          30% {
            transform: scale(0.95);
          }
          45% {
            transform: scale(1.15);
          }
          60% {
            transform: scale(0.98);
          }
          75% {
            transform: scale(1.05);
          }
          100% {
            transform: scale(1);
          }
        }
        .animate-bounce-scale {
          animation: bounce-scale 0.6s cubic-bezier(0.34, 1.56, 0.64, 1);
        }
      `}</style>
    </span>
  );
}
