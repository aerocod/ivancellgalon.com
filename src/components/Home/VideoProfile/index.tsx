import React from "react";

const DRIVE_FILE_ID = "1ac728_h3gYPuOUfdrt1bok-WbfyCnJGu";
const DRIVE_EMBED_URL = `https://drive.google.com/file/d/${DRIVE_FILE_ID}/preview`;
const DRIVE_VIEW_URL = `https://drive.google.com/file/d/${DRIVE_FILE_ID}/view`;

const VideoProfile = () => {
  return (
    <section className="overflow-hidden pt-15">
      <div className="max-w-[1170px] w-full mx-auto px-4 sm:px-8 xl:px-0 pb-15 border-b border-gray-3">
        {/* <!-- section title --> */}
        <div className="mb-7 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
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

          <a
            href={DRIVE_VIEW_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 self-start sm:self-auto font-medium text-custom-sm py-2 px-4 rounded-md border border-blue/25 bg-blue-light-5/60 text-blue ease-out duration-200 hover:bg-blue hover:text-white hover:border-blue"
          >
            <span>Buka di Google Drive</span>
            <svg
              width="14"
              height="14"
              viewBox="0 0 16 16"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              aria-hidden="true"
            >
              <path
                d="M6 3.5H3.5C2.67157 3.5 2 4.17157 2 5V12.5C2 13.3284 2.67157 14 3.5 14H11C11.8284 14 12.5 13.3284 12.5 12.5V10M9.5 2H14M14 2V6.5M14 2L7.5 8.5"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </a>
        </div>

        {/* <!-- responsive 16:9 Drive video embed --> */}
        <div className="rounded-xl border border-gray-3 bg-white p-2 sm:p-3 shadow-2">
          <div className="relative w-full h-0 pb-[56.25%] overflow-hidden rounded-lg bg-dark/5">
            <iframe
              src={DRIVE_EMBED_URL}
              title="Video Profil Ivan Cell Galon"
              className="absolute inset-0 w-full h-full border-0"
              allow="autoplay; fullscreen; picture-in-picture"
              allowFullScreen
              loading="lazy"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default VideoProfile;
