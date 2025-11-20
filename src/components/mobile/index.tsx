import React from "react";
import { cn } from "~/lib/cn";
import "./style.css";

interface MobilePreviewProps {
  children: React.ReactNode;
  className?: string;
  showFrame?: boolean;
  deviceType?: "iphone" | "android";
}

export default function MobilePreview({
  children,
  className,
  showFrame = true,
  deviceType = "iphone",
}: MobilePreviewProps) {
  return (
    <div
      className={cn(
        "flex justify-center items-center p-8 bg-gray-100",
        className
      )}
    >
      <div
        className={cn(
          "relative",
          showFrame && "mobile-frame",
          deviceType === "iphone" ? "iphone-frame" : "android-frame"
        )}
      >
        {/* Mobile Frame */}
        {showFrame && (
          <>
            {/* Top notch/status bar */}
            <div className="absolute top-0 left-1/2 transform -translate-x-1/2 w-32 h-6 bg-black rounded-b-2xl z-20" />

            {/* Status indicators */}
            <div className="absolute top-3 right-7 flex items-center space-x-1 z-20">
              <div className="flex space-x-1">
                <div className="w-1 h-1 bg-white rounded-full"></div>
                <div className="w-1 h-1 bg-white rounded-full"></div>
                <div className="w-1 h-1 bg-white rounded-full"></div>
              </div>
              <div className="w-6 h-3 border border-white rounded-sm">
                <div className="w-5 h-2.5 ml-0.5 bg-green-500 rounded-sm" />
              </div>
            </div>

            {/* Home indicator */}
            <div className="absolute bottom-2 left-1/2 transform -translate-x-1/2 w-32 h-1 bg-white rounded-full z-20" />
          </>
        )}

        {/* Screen Content */}
        <div
          className={cn(
            "relative bg-white overflow-hidden",
            showFrame ? "mobile-screen" : "w-full h-full"
          )}
        >
          <div className="h-full overflow-y-auto scrollbar-hide">
            {children}
          </div>
        </div>
      </div>
    </div>
  );
}
