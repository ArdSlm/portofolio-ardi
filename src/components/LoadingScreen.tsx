"use client";

import { useEffect, useState } from "react";
import { Cpu, Zap, CircuitBoard, Activity } from "lucide-react";

export default function LoadingScreen() {
  const [loading, setLoading] = useState(true);
  const [progress, setProgress] = useState(0);
  const [currentStep, setCurrentStep] = useState(0);

  const steps = [
    { icon: Cpu, label: "Initializing ESP32...", color: "text-blue-400" },
    { icon: CircuitBoard, label: "Loading PCB Design...", color: "text-amber-400" },
    { icon: Zap, label: "Configuring FreeRTOS...", color: "text-yellow-400" },
    { icon: Activity, label: "Starting IoT Services...", color: "text-green-400" },
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(() => setLoading(false), 500);
          return 100;
        }
        return prev + 2;
      });
    }, 50);

    const stepInterval = setInterval(() => {
      setCurrentStep((prev) => {
        if (prev >= steps.length - 1) return prev;
        return prev + 1;
      });
    }, 500);

    return () => {
      clearInterval(interval);
      clearInterval(stepInterval);
    };
  }, []);

  if (!loading) return null;

  const CurrentIcon = steps[currentStep]?.icon || Activity;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-gray-950">
      {/* Circuit board pattern background */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: `
            linear-gradient(90deg, #3b82f6 1px, transparent 1px),
            linear-gradient(#3b82f6 1px, transparent 1px)
          `,
          backgroundSize: '40px 40px'
        }} />
      </div>

      <div className="relative z-10 w-full max-w-md p-8">
        {/* Main loading card */}
        <div className="rounded-2xl bg-gray-900/80 backdrop-blur-sm border border-gray-800 p-8 shadow-2xl">
          {/* Header */}
          <div className="flex items-center justify-center gap-3 mb-8">
            <div className="relative">
              <Cpu className="w-12 h-12 text-amber-400" />
              <div className="absolute -top-1 -right-1 w-3 h-3 bg-green-500 rounded-full animate-pulse" />
            </div>
            <div>
              <h2 className="text-xl font-bold text-white">Automation Engineering</h2>
              <p className="text-gray-400 text-sm">Ardi Salim</p>
            </div>
          </div>

          {/* Progress bar */}
          <div className="mb-6">
            <div className="h-2 bg-gray-800 rounded-full overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-blue-500 via-amber-500 to-green-500 transition-all duration-100 ease-linear"
                style={{ width: `${progress}%` }}
              />
            </div>
            <div className="flex justify-between mt-2 text-xs text-gray-400">
              <span>{progress}%</span>
              <span>Loading System</span>
            </div>
          </div>

          {/* Current step */}
          <div className="flex items-center gap-3 p-3 rounded-lg bg-gray-800/50 border border-gray-700">
            <CurrentIcon className={`w-5 h-5 ${steps[currentStep]?.color}`} />
            <span className="text-gray-300 text-sm">{steps[currentStep]?.label}</span>
            <div className="ml-auto">
              <div className="w-2 h-2 bg-amber-400 rounded-full animate-ping" />
            </div>
          </div>

          {/* Technical info */}
          <div className="mt-6 grid grid-cols-3 gap-2 text-center">
            <div className="p-2 rounded bg-gray-800/30">
              <div className="text-amber-400 text-xs font-mono">ESP32</div>
              <div className="text-gray-500 text-[10px]">MCU</div>
            </div>
            <div className="p-2 rounded bg-gray-800/30">
              <div className="text-blue-400 text-xs font-mono">FreeRTOS</div>
              <div className="text-gray-500 text-[10px]">OS</div>
            </div>
            <div className="p-2 rounded bg-gray-800/30">
              <div className="text-green-400 text-xs font-mono">IoT</div>
              <div className="text-gray-500 text-[10px]">Network</div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="mt-4 text-center">
          <p className="text-gray-600 text-xs font-mono">
            &lt;embedded systems /&gt; &lt;robotika /&gt; &lt;iot /&gt;
          </p>
        </div>
      </div>
    </div>
  );
}
