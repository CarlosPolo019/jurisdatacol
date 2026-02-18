import { ExternalLink, Landmark } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle
} from "@/components/ui/card";

export default function CourtCard({ courtKey, court, query, onSearch }) {
  const MotionArticle = motion.article;
  const shouldReduceMotion = useReducedMotion();
  const domain = new URL(court.baseUrl).hostname.replace("www.", "");

  return (
    <MotionArticle
      initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={shouldReduceMotion ? { duration: 0 } : { duration: 0.25 }}
    >
      <Card className="h-full border-border/70 bg-card/95">
        <CardHeader>
          <div className="mb-3 inline-flex w-fit items-center gap-2 rounded-full border border-border/60 bg-secondary/70 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-secondary-foreground">
            <Landmark className="h-3.5 w-3.5" aria-hidden="true" />
            Fuente Oficial
          </div>
          <CardTitle>{court.name}</CardTitle>
          <CardDescription>{court.description}</CardDescription>
        </CardHeader>
        <CardContent className="flex h-full flex-col justify-between gap-4">
          <p className="text-xs text-muted-foreground">
            URL base: <span className="font-semibold">{domain}</span>
          </p>
          <Button onClick={() => onSearch(courtKey, query)} className="w-full" disabled={!query.trim()}>
            <ExternalLink className="h-4 w-4" aria-hidden="true" />
            Buscar en esta Corte
          </Button>
        </CardContent>
      </Card>
    </MotionArticle>
  );
}
