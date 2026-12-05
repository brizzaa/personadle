import React, { useState } from "react";
import { proxiedImageUrl } from "../utils/imageProxy";

interface PersonaImageProps {
  src: string;
  alt: string;
  className?: string;
  onLoad?: () => void;
  onError?: () => void;
  style?: React.CSSProperties;
}

type LoadState = "loading" | "loaded" | "error";

// Un solo tentativo, dal proxy di DuckDuckGo: niente catena di riserva verso
// altri servizi o verso l'host originale. Se fallisce: "Image not available".
const PersonaImage: React.FC<PersonaImageProps> = ({
  src,
  alt,
  className = "",
  onLoad,
  onError,
  style,
}) => {
  const proxied = src ? proxiedImageUrl(src) : "";
  // Lo stato è legato all'URL: quando cambia la Persona si riparte da "loading".
  const [status, setStatus] = useState<{ url: string; state: LoadState }>({
    url: proxied,
    state: "loading",
  });
  const state: LoadState = !proxied
    ? "error"
    : status.url === proxied
      ? status.state
      : "loading";

  if (state === "error") {
    return (
      <div
        className={`${className} bg-[#202020] flex items-center justify-center`}
      >
        <div className="text-center text-white">
          <div className="text-sm font-bold">Persona</div>
          <div className="text-xs opacity-75">Image not available</div>
        </div>
      </div>
    );
  }

  return (
    <div className={`${className} relative overflow-hidden`}>
      {state === "loading" && (
        <div
          className="absolute inset-0 flex items-center justify-center z-10"
          style={{ backgroundColor: "#202020" }}
        >
          <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-yellow-400"></div>
        </div>
      )}

      <img
        key={proxied}
        src={proxied}
        alt={alt}
        referrerPolicy="no-referrer"
        className={`w-full h-full object-contain transition-opacity duration-200 ${
          state === "loading" ? "opacity-0" : "opacity-100"
        }`}
        style={style}
        loading="eager"
        onLoad={() => {
          setStatus({ url: proxied, state: "loaded" });
          onLoad?.();
        }}
        onError={() => {
          setStatus({ url: proxied, state: "error" });
          onError?.();
        }}
      />
    </div>
  );
};

export default PersonaImage;
