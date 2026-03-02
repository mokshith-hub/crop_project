import { useState } from "react";
import { Beaker, AlertTriangle, CheckCircle2, ArrowUp } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { suggestFertilizer, cropIdealNutrients, type FertilizerResult } from "@/lib/cropData";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/hooks/useAuth";
import { useToast } from "@/hooks/use-toast";

const crops = Object.keys(cropIdealNutrients);

export default function FertilizerSuggestion() {
  const { user } = useAuth();
  const { toast } = useToast();
  const [crop, setCrop] = useState("");
  const [N, setN] = useState("");
  const [P, setP] = useState("");
  const [K, setK] = useState("");
  const [results, setResults] = useState<FertilizerResult[] | null>(null);

  const handleAnalyze = async () => {
    if (!crop || [N, P, K].some((v) => v === "" || isNaN(parseFloat(v)))) return;
    const res = suggestFertilizer(crop, parseFloat(N), parseFloat(P), parseFloat(K));
    setResults(res);

    if (user && res.length > 0) {
      const { error } = await supabase.from("fertilizer_suggestions").insert({
        user_id: user.id,
        crop,
        n: parseFloat(N), p: parseFloat(P), k: parseFloat(K),
        results: res as any,
      });
      if (error) toast({ title: "Failed to save", description: error.message, variant: "destructive" });
    }
  };

  const statusConfig = {
    low: { icon: <AlertTriangle className="h-5 w-5 text-warning" />, bg: "bg-warning/10 border-warning/30", label: "Deficient" },
    adequate: { icon: <CheckCircle2 className="h-5 w-5 text-success" />, bg: "bg-success/10 border-success/30", label: "Adequate" },
    high: { icon: <ArrowUp className="h-5 w-5 text-destructive" />, bg: "bg-destructive/10 border-destructive/30", label: "Excess" },
  };

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="space-y-1.5">
          <Label className="text-sm font-medium text-foreground">Current Crop</Label>
          <Select value={crop} onValueChange={setCrop}>
            <SelectTrigger className="bg-background border-input">
              <SelectValue placeholder="Select crop" />
            </SelectTrigger>
            <SelectContent>
              {crops.map((c) => (
                <SelectItem key={c} value={c}>{c}</SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        <div className="space-y-1.5">
          <Label className="text-sm font-medium text-foreground">Nitrogen (N)</Label>
          <Input type="number" min={0} max={140} value={N} onChange={(e) => setN(e.target.value)} placeholder="kg/ha" className="bg-background border-input" />
        </div>
        <div className="space-y-1.5">
          <Label className="text-sm font-medium text-foreground">Phosphorus (P)</Label>
          <Input type="number" min={5} max={145} value={P} onChange={(e) => setP(e.target.value)} placeholder="kg/ha" className="bg-background border-input" />
        </div>
        <div className="space-y-1.5">
          <Label className="text-sm font-medium text-foreground">Potassium (K)</Label>
          <Input type="number" min={5} max={205} value={K} onChange={(e) => setK(e.target.value)} placeholder="kg/ha" className="bg-background border-input" />
        </div>
      </div>

      <Button onClick={handleAnalyze} size="lg" className="w-full sm:w-auto">
        <Beaker className="mr-2 h-5 w-5" /> Analyze & Suggest Fertilizer
      </Button>

      {results && (
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 animate-fade-in-up">
          {results.map((r) => {
            const cfg = statusConfig[r.status];
            return (
              <Card key={r.nutrient} className={`border ${cfg.bg} overflow-hidden`}>
                <CardContent className="p-5 space-y-3">
                  <div className="flex items-center gap-2">
                    {cfg.icon}
                    <div>
                      <p className="font-semibold text-foreground">{r.nutrient}</p>
                      <p className="text-xs text-muted-foreground">{cfg.label}</p>
                    </div>
                  </div>
                  <p className="text-sm text-muted-foreground">{r.detail}</p>
                  {r.fertilizer && (
                    <div className="rounded-md bg-primary/10 p-3 border border-primary/20">
                      <p className="text-xs text-muted-foreground">Recommended Fertilizer</p>
                      <p className="font-serif font-semibold text-primary text-lg">{r.fertilizer}</p>
                    </div>
                  )}
                </CardContent>
              </Card>
            );
          })}
        </div>
      )}
    </div>
  );
}
