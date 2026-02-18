import { Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export default function SearchBar({ query, onQueryChange, onSearch }) {
  const isDisabled = !query.trim();

  const handleSubmit = (event) => {
    event.preventDefault();
    if (!isDisabled) {
      onSearch();
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="grid w-full gap-3 rounded-3xl border border-border/80 bg-card/90 p-4 backdrop-blur sm:grid-cols-[1fr_auto] sm:items-center"
      aria-label="Formulario de busqueda juridica"
    >
      <Input
        type="search"
        value={query}
        onChange={(event) => onQueryChange(event.target.value)}
        name="query"
        autoComplete="off"
        inputMode="search"
        placeholder="Ejemplo: despido sin justa causa…"
        aria-label="Consulta juridica"
      />
      <Button type="submit" size="lg" disabled={isDisabled}>
        <Search className="h-4 w-4" aria-hidden="true" />
        Buscar
      </Button>
    </form>
  );
}
