"use client";
import React, { createContext, useContext, useState } from "react";

interface MediaSyncContextType {
  isVideoAudible: boolean;
  setIsVideoAudible: (audible: boolean) => void;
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
  const [isVideoAudible, setIsVideoAudible] = useState(false);

  return (
    <MediaSyncContext.Provider value={{ isVideoAudible, setIsVideoAudible }}>
      {children}
    </MediaSyncContext.Provider>
  );
};
