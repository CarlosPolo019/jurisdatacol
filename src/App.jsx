import { useCallback, useEffect, useState } from "react";
import { Scale, ShieldCheck } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import Filters from "@/components/Filters";
import SearchBar from "@/components/SearchBar";
import CourtsGrid from "@/components/CourtsGrid";
import { COURTS } from "@/config/courts";
import { openCourtSearch, sanitizeSearchQuery } from "@/utils/buildSearchUrl";

const ALL_COURTS = "todas";
const MOTION_NONE = { duration: 0 };

function readInitialQuery() {
  if (typeof window === "undefined") return "";
  return sanitizeSearchQuery(new URLSearchParams(window.location.search).get("q") || "");
}

function readInitialCourt() {
  if (typeof window === "undefined") return ALL_COURTS;
  const value = new URLSearchParams(window.location.search).get("court");
  return value && COURTS[value] ? value : ALL_COURTS;
}

export default function App() {
  const MotionHeader = motion.header;
  const MotionSection = motion.section;
  const shouldReduceMotion = useReducedMotion();
  const [query, setQuery] = useState(readInitialQuery);
  const [selectedCourt, setSelectedCourt] = useState(readInitialCourt);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const sanitizedQuery = sanitizeSearchQuery(query);

    if (sanitizedQuery) {
      params.set("q", sanitizedQuery);
    } else {
      params.delete("q");
    }

    if (selectedCourt !== ALL_COURTS) {
      params.set("court", selectedCourt);
    } else {
      params.delete("court");
    }

    const nextQuery = params.toString();
    const nextUrl = `${window.location.pathname}${nextQuery ? `?${nextQuery}` : ""}${window.location.hash}`;
    window.history.replaceState(null, "", nextUrl);
  }, [query, selectedCourt]);

  const searchInCourt = useCallback((courtKey, currentQuery) => {
    openCourtSearch(courtKey, currentQuery);
  }, []);

  const handleSearch = useCallback(() => {
    const targetCourts =
      selectedCourt === ALL_COURTS ? Object.keys(COURTS) : [selectedCourt];

    targetCourts.forEach((courtKey) => {
      searchInCourt(courtKey, query);
    });
  }, [query, searchInCourt, selectedCourt]);

  return (
    <>
      <a
        href="#main-content"
        className="sr-only rounded-md bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground focus:not-sr-only focus:absolute focus:left-4 focus:top-4"
      >
        Ir al contenido principal
      </a>

      <main
        id="main-content"
        className="mx-auto flex min-h-screen w-full max-w-6xl flex-col gap-8 px-4 py-8 sm:px-6 lg:px-8"
      >
      <MotionHeader
        className="relative overflow-hidden rounded-[2rem] border border-border/70 bg-card/85 p-6 shadow-legal backdrop-blur sm:p-9"
        initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={shouldReduceMotion ? MOTION_NONE : { duration: 0.3 }}
      >
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_80%_20%,rgba(35,92,134,0.15),transparent_42%),radial-gradient(circle_at_10%_80%,rgba(212,109,65,0.2),transparent_30%)]" />

        <div className="relative space-y-4">
          <div className="inline-flex items-center gap-2 rounded-full border border-border/70 bg-secondary/70 px-4 py-1.5 text-xs font-bold uppercase tracking-[0.2em] text-secondary-foreground">
            <ShieldCheck className="h-4 w-4" aria-hidden="true" />
            Solo Fuentes Oficiales
          </div>

          <h1 className="text-balance font-serif text-3xl leading-tight sm:text-5xl">
            JurisData Colombia
          </h1>

          <p className="max-w-3xl text-sm text-muted-foreground sm:text-base">
            Meta-buscador juridico para lanzar consultas en portales oficiales de
            jurisprudencia, sin scraping, sin backend y sin consumo de APIs externas.
          </p>
        </div>
      </MotionHeader>

      <MotionSection
        className="grid gap-4 rounded-3xl border border-border/70 bg-card/90 p-4 shadow-legal backdrop-blur sm:p-6"
        initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={shouldReduceMotion ? MOTION_NONE : { duration: 0.35, delay: 0.05 }}
      >
        <div className="flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.14em] text-muted-foreground">
          <Scale className="h-4 w-4" aria-hidden="true" />
          Busqueda
        </div>

        <SearchBar query={query} onQueryChange={setQuery} onSearch={handleSearch} />
        <Filters selectedCourt={selectedCourt} onCourtChange={setSelectedCourt} />
      </MotionSection>

      <CourtsGrid courts={COURTS} query={query} onSearchCourt={searchInCourt} />
      </main>
    </>
  );
}
