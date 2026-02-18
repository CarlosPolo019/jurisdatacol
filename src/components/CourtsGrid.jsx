import CourtCard from "@/components/CourtCard";

export default function CourtsGrid({ courts, query, onSearchCourt }) {
  return (
    <section aria-label="Cortes disponibles" className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
      {Object.entries(courts).map(([key, court]) => (
        <CourtCard
          key={key}
          courtKey={key}
          court={court}
          query={query}
          onSearch={onSearchCourt}
        />
      ))}
    </section>
  );
}
