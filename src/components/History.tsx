import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/hooks/useAuth";
import { Card, CardContent } from "@/components/ui/card";
import { format } from "date-fns";

interface CropRec {
  id: string;
  recommended_crop: string;
  confidence: number;
  n: number;
  p: number;
  k: number;
  ph: number;
  temperature: number;
  humidity: number;
  rainfall: number;
  top_3: { crop: string; emoji: string; confidence: number }[];
  created_at: string;
}

interface FertSug {
  id: string;
  crop: string;
  n: number;
  p: number;
  k: number;
  results: { nutrient: string; status: string; fertilizer: string | null; detail: string }[];
  created_at: string;
}

export default function History() {
  const { user } = useAuth();
  const [cropRecs, setCropRecs] = useState<CropRec[]>([]);
  const [fertSugs, setFertSugs] = useState<FertSug[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user) return;
    const fetchHistory = async () => {
      setLoading(true);
      const [{ data: crops }, { data: ferts }] = await Promise.all([
        supabase.from("crop_recommendations").select("*").order("created_at", { ascending: false }).limit(20),
        supabase.from("fertilizer_suggestions").select("*").order("created_at", { ascending: false }).limit(20),
      ]);
      setCropRecs((crops as unknown as CropRec[]) || []);
      setFertSugs((ferts as unknown as FertSug[]) || []);
      setLoading(false);
    };
    fetchHistory();
  }, [user]);

  if (loading) return <p className="text-center text-muted-foreground py-8">Loading history…</p>;

  if (!cropRecs.length && !fertSugs.length) {
    return <p className="text-center text-muted-foreground py-8">No history yet. Run a crop recommendation or fertilizer analysis to see results here.</p>;
  }

  return (
    <div className="space-y-8">
      {cropRecs.length > 0 && (
        <div className="space-y-3">
          <h3 className="text-lg font-serif font-semibold text-foreground">Crop Recommendations</h3>
          <div className="space-y-3">
            {cropRecs.map((r) => (
              <Card key={r.id} className="glass-card">
                <CardContent className="p-4 flex flex-col sm:flex-row sm:items-center gap-3">
                  <div className="flex-1 space-y-1">
                    <p className="font-semibold text-foreground">
                      {(r.top_3 as any)?.[0]?.emoji ?? "🌾"} {r.recommended_crop}
                      <span className="ml-2 text-sm text-primary font-mono">{(r.confidence * 100).toFixed(1)}%</span>
                    </p>
                    <p className="text-xs text-muted-foreground">
                      N={r.n} P={r.p} K={r.k} pH={r.ph} T={r.temperature}°C H={r.humidity}% Rain={r.rainfall}mm
                    </p>
                  </div>
                  <span className="text-xs text-muted-foreground whitespace-nowrap">
                    {format(new Date(r.created_at), "MMM d, yyyy h:mm a")}
                  </span>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      )}

      {fertSugs.length > 0 && (
        <div className="space-y-3">
          <h3 className="text-lg font-serif font-semibold text-foreground">Fertilizer Suggestions</h3>
          <div className="space-y-3">
            {fertSugs.map((f) => (
              <Card key={f.id} className="glass-card">
                <CardContent className="p-4 flex flex-col sm:flex-row sm:items-center gap-3">
                  <div className="flex-1 space-y-1">
                    <p className="font-semibold text-foreground">{f.crop}</p>
                    <p className="text-xs text-muted-foreground">
                      N={f.n} P={f.p} K={f.k} →{" "}
                      {(f.results as any[]).map((r) =>
                        r.fertilizer ? `${r.nutrient}: ${r.fertilizer}` : `${r.nutrient}: OK`
                      ).join(", ")}
                    </p>
                  </div>
                  <span className="text-xs text-muted-foreground whitespace-nowrap">
                    {format(new Date(f.created_at), "MMM d, yyyy h:mm a")}
                  </span>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
