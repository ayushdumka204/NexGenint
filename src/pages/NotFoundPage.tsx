
import React, { useEffect } from "react";

const NotFound: React.FC = () => {
  useEffect(() => {
    const previousHtmlOverflow = document.documentElement.style.overflow;
    const previousBodyOverflow = document.body.style.overflow;

    document.documentElement.style.overflow = "hidden";
    document.body.style.overflow = "hidden";

    return () => {
      document.documentElement.style.overflow = previousHtmlOverflow;
      document.body.style.overflow = previousBodyOverflow;
    };
  }, []);

  return (
    <div className="fixed inset-0 z-[9999] flex min-h-screen w-full items-center justify-center overflow-hidden bg-white px-5">
      {/* Cloud Background */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute inset-x-0 top-[12%] h-[55%] opacity-80 blur-2xl
          bg-[radial-gradient(ellipse_at_20%_60%,#dceeed_0%,transparent_45%),radial-gradient(ellipse_at_75%_65%,#d8e9e7_0%,transparent_45%),radial-gradient(ellipse_at_50%_100%,#e5f5f3_0%,transparent_55%)]"
        />

        <div className="absolute -bottom-20 left-0 h-80 w-full bg-gradient-to-t from-[#dff3f0]/80 to-transparent blur-3xl" />
      </div>

      {/* Main Content */}
      <div className="relative z-10 flex w-full max-w-5xl flex-col items-center text-center">

        {/* 404 Text */}
        <div className="relative mb-[-12px] select-none">
          <h1 className="bg-gradient-to-b from-[#6c9994] via-[#8eb6b0] to-[#e4f5f2] bg-clip-text text-[150px] font-bold leading-[0.9] tracking-[-10px] text-transparent sm:text-[230px] md:text-[280px]">
            404
          </h1>

          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-[45%] bg-gradient-to-b from-transparent to-white/60" />
        </div>

        {/* Error Message */}
        <div className="relative z-10 mt-16">
          <h2 className="text-2xl font-medium tracking-tight text-black sm:text-3xl md:text-[32px]">
            Sorry, that page could not be found
          </h2>

          <p className="mt-3 text-[11px] font-normal text-gray-500 sm:text-xs">
            The requested page either doesn't exist or you don't have access to it.
          </p>

          {/* Home Button */}
          <button
            onClick={() => window.location.assign("/")}
            className="mt-7 rounded-lg bg-[#40127a] px-5 py-3 text-[11px] font-medium !text-white shadow-md transition-all duration-300 hover:-translate-y-1 hover:bg-[#32105f] hover:shadow-lg active:scale-95"
          >
            Go Back Home
          </button>
        </div>
      </div>

      <style>
        {`
          .side-scroll-progress {
            display: none !important;
          }
        `}
      </style>
    </div>
  );
};

export default NotFound;
