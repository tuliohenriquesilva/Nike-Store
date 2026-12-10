import { useState, useEffect, useRef } from "react";

// Modelo 3D (public/models). Se o arquivo não existir, usa o fallback (foto ou bloco cinza).
function Model3D({ srcs, variant, className, interactive = true, rotate = false, fallback = null }) {
  const key = srcs.join("|");
  const [state, setState] = useState({ key, i: 0, ready: false });
  const i = state.key === key ? state.i : 0;
  const ready = state.key === key ? state.ready : false;
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const onError = () => setState({ key, i: i + 1, ready: false });
    const onLoad = () => setState({ key, i, ready: true });
    el.addEventListener("error", onError);
    el.addEventListener("load", onLoad);
    return () => {
      el.removeEventListener("error", onError);
      el.removeEventListener("load", onLoad);
    };
  }, [key, i]);

  if (i >= srcs.length) return fallback;

  const extra = interactive
    ? { "camera-controls": "", "auto-rotate": "", "auto-rotate-delay": "0", "rotation-per-second": "18deg", "disable-zoom": "", "touch-action": "pan-y", "camera-orbit": "-38deg 76deg auto" }
    : { "interaction-prompt": "none", "disable-zoom": "", "disable-pan": "", "camera-orbit": "-38deg 76deg auto", ...(rotate ? { "auto-rotate": "", "auto-rotate-delay": "0" } : {}) };
  if (variant) extra["variant-name"] = variant;

  return (
    <>
      {interactive && !ready && <span className="m3d-load">CARREGANDO 3D…</span>}
      <model-viewer
        ref={ref}
        key={srcs[i]}
        class={className}
        src={srcs[i]}
        alt="Tênis em 3D"
        shadow-intensity={interactive ? "1.1" : "0"}
        exposure="1.05"
        {...extra}
      />
    </>
  );
}

export default Model3D;
