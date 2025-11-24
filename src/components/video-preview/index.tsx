import React from "react";
import { cn } from "~/lib/cn";

export interface VideoPreviewProps
  extends React.HTMLAttributes<HTMLDivElement> {
  src: string;
  poster?: string;
  marginClass?: string;
  onPlay?: () => void;
}

export const VideoPreview: React.FC<VideoPreviewProps> = ({
  src,
  poster,
  marginClass = "mb-4",
  onPlay,
  className,
  ...rest
}) => {
  return (
    <div
      className={cn("relative w-full cursor-pointer", marginClass, className)}
      onClick={onPlay}
      {...rest}
    >
      <video
        className="max-w-full"
        src={src}
        poster={poster}
        preload="metadata"
        controls={false}
      />
      <div className="absolute inset-0 bg-black/25 transition-opacity" />
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="w-18 h-18 bg-[url('/assets/images/videoTrimmerIcon.png')] bg-no-repeat bg-[length:8.875rem]" />
      </div>
    </div>
  );
};

export default VideoPreview;
