"use client";
import React, { createContext, useContext, useState } from "react";

interface MediaSyncContextType {
  isVideoPlaying: boolean;
  setIsVideoPlaying: (playing: boolean) => void;
}

const MediaSyncContext = createContext<MediaSyncContextType | undefined>(
  undefined
);

export const useMediaSyncContext = () => {
  const context = useContext(MediaSyncContext);
  if (!context) {
    throw new Error(
      "useMediaSyncContext must be used within a MediaSyncProvider"
    );
  }
  return context;
};

export const MediaSyncProvider = ({
  children,
}: {
  children: React.ReactNode;
}) => {
  const [isVideoPlaying, setIsVideoPlaying] = useState(false);

  return (
    <MediaSyncContext.Provider value={{ isVideoPlaying, setIsVideoPlaying }}>
      {children}
    </MediaSyncContext.Provider>
  );
};
