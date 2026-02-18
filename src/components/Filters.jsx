import { COURTS } from "@/config/courts";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue
} from "@/components/ui/select";

export default function Filters({ selectedCourt, onCourtChange }) {
  return (
    <div className="flex flex-col gap-2">
      <label className="text-sm font-semibold text-foreground" htmlFor="court-filter">
        Corte
      </label>
      <Select value={selectedCourt} onValueChange={onCourtChange}>
        <SelectTrigger id="court-filter" aria-label="Filtro de corte" className="max-w-sm">
          <SelectValue placeholder="Selecciona una corte" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="todas">Todas las cortes</SelectItem>
          {Object.entries(COURTS).map(([key, court]) => (
            <SelectItem key={key} value={key}>
              {court.name}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  );
}
