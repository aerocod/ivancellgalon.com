"use client";
import React, { useEffect, useRef, useState } from "react";
import { useMediaSyncContext } from "@/app/context/MediaSyncContext";

const VideoProfile = () => {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [hasStarted, setHasStarted] = useState(false);
  const { setIsVideoAudible } = useMediaSyncContext();

  const syncVideoAudible = (video: HTMLVideoElement | null) => {
    if (!video) {
      setIsVideoAudible(false);
      return;
    }
    const playingWithSound =
      !video.paused && !video.ended && !video.muted && video.volume > 0;
    setIsVideoAudible(playingWithSound);
  };

  useEffect(() => {
    return () => {
      setIsVideoAudible(false);
    };
  }, [setIsVideoAudible]);

  const handlePlayClick = () => {
    const video = videoRef.current;
    if (!video) return;
    setHasStarted(true);
    video.play().catch(() => {
      // Fallback: native controls remain visible if autoplay is restricted
    });
  };

  return (
    <section className="overflow-hidden pt-15">
      <div className="max-w-[1170px] w-full mx-auto px-4 sm:px-8 xl:px-0 pb-15 border-b border-gray-3">
        {/* <!-- section title --> */}
        <div className="mb-7 flex items-center justify-between">
          <div>
            <span className="flex items-center gap-2.5 font-medium text-dark mb-1.5">
              <svg
                width="20"
                height="20"
                viewBox="0 0 20 20"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                aria-hidden="true"
              >
                <rect
                  x="1.75"
                  y="3.5"
                  width="16.5"
                  height="13"
                  rx="3"
                  stroke="#3C50E0"
                  strokeWidth="1.5"
                />
                <path
                  d="M8.25 7.4L12.75 10L8.25 12.6V7.4Z"
                  fill="#3C50E0"
                  stroke="#3C50E0"
                  strokeWidth="1.2"
                  strokeLinejoin="round"
                />
              </svg>
              Video Profil
            </span>
            <h2 className="font-semibold text-xl xl:text-heading-5 text-dark">
              Profil Ivan Cell Galon
            </h2>
          </div>
        </div>

        {/* <!-- responsive 16:9 HTML5 video player --> */}
        <div className="rounded-xl border border-gray-3 bg-white p-2 sm:p-3 shadow-2">
          <div className="relative w-full h-0 pb-[56.25%] overflow-hidden rounded-lg bg-dark">
            <video
              ref={videoRef}
              src="/video/ivancell-profile.mp4"
              poster="/video/ivancell-profile-poster.jpg"
              controls
              playsInline
              preload="metadata"
              onPlay={() => {
                setHasStarted(true);
                syncVideoAudible(videoRef.current);
              }}
              onPause={() => syncVideoAudible(videoRef.current)}
              onEnded={() => syncVideoAudible(videoRef.current)}
              onVolumeChange={() => syncVideoAudible(videoRef.current)}
              className="absolute inset-0 w-full h-full object-cover"
            >
              Browser Anda tidak mendukung pemutaran video HTML5.
            </video>

            {!hasStarted && (
              <button
                type="button"
                onClick={handlePlayClick}
                aria-label="Putar Video Profil Ivan Cell Galon"
                className="group absolute inset-0 flex items-center justify-center bg-dark/15 transition-colors duration-200 hover:bg-dark/25 focus:outline-none"
              >
                <span className="flex items-center justify-center w-14 h-14 sm:w-18 sm:h-18 rounded-full bg-blue text-white shadow-lg ring-4 ring-white/80 transition-transform duration-200 group-hover:scale-105">
                  <svg
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    className="ml-1 w-6 h-6 sm:w-7 sm:h-7"
                    aria-hidden="true"
                  >
                    <path
                      d="M7 5.25L19 12L7 18.75V5.25Z"
                      fill="currentColor"
                    />
                  </svg>
                </span>
              </button>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default VideoProfile;
