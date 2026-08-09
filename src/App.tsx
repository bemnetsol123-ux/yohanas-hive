import { lazy, Suspense, useEffect, useState } from "react";
import YohanasHiveMenu from "./YohanasHiveMenu";

const SanityStudio = lazy(() => import("./sanity-studio"));

function useStudioRoute() {
  const [isStudio, setIsStudio] = useState(() =>
    window.location.pathname.startsWith("/studio")
  );
  useEffect(() => {
    const onPop = () =>
      setIsStudio(window.location.pathname.startsWith("/studio"));
    window.addEventListener("popstate", onPop);
    return () => window.removeEventListener("popstate", onPop);
  }, []);
  return isStudio;
}

function StudioFallback() {
  return (
    <div className="min-h-screen w-full grid place-items-center bg-[#FAF7F2] text-[#1C1917]">
      <p className="font-body text-sm text-[#78716C]">Loading studio…</p>
    </div>
  );
}

function App() {
  const isStudio = useStudioRoute();
  if (isStudio) {
    return (
      <Suspense fallback={<StudioFallback />}>
        <SanityStudio />
      </Suspense>
    );
  }
  return <YohanasHiveMenu />;
}

export default App;
