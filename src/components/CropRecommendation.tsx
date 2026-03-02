import { useState } from "react";
import { Leaf, Thermometer, Droplets, CloudRain, FlaskConical } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent } from "@/components/ui/card";
import { predictCrop, type PredictionResult } from "@/lib/cropData";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/hooks/useAuth";
import { useToast } from "@/hooks/use-toast";

interface FieldProps {
  label: string;
  icon: React.ReactNode;
  value: string;
  onChange: (v: string) => void;
  min: number;
  max: number;
  unit: string;
}

const InputField = ({ label, icon, value, onChange, min, max, unit }: FieldProps) => (
  <div className="space-y-1.5">
    <Label className="flex items-center gap-1.5 text-sm font-medium text-foreground">
      {icon}
      {label}
      <span className="text-muted-foreground text-xs ml-auto">{min}–{max} {unit}</span>
    </Label>
    <Input
      type="number"
      min={min}
      max={max}
      step="0.1"
      value={value}
      onChange={(e) => onChange(e.target.value)}
      placeholder={`Enter ${label.toLowerCase()}`}
      className="bg-background border-input"
    />
  </div>
);

export default function CropRecommendation() {
  const { user } = useAuth();
  const { toast } = useToast();
  const [values, setValues] = useState({
    N: "", P: "", K: "", ph: "", temperature: "", humidity: "", rainfall: "",
  });
  const [results, setResults] = useState<PredictionResult[] | null>(null);

  const update = (key: string) => (v: string) => setValues((prev) => ({ ...prev, [key]: v }));

  const handlePredict = async () => {
    const nums = {
      N: parseFloat(values.N), P: parseFloat(values.P), K: parseFloat(values.K),
      ph: parseFloat(values.ph), temperature: parseFloat(values.temperature),
      humidity: parseFloat(values.humidity), rainfall: parseFloat(values.rainfall),
    };
    if (Object.values(nums).some(isNaN)) return;
    const preds = predictCrop(nums.N, nums.P, nums.K, nums.temperature, nums.humidity, nums.ph, nums.rainfall);
    setResults(preds);

    if (user && preds.length > 0) {
      const { error } = await supabase.from("crop_recommendations").insert({
        user_id: user.id,
        n: nums.N, p: nums.P, k: nums.K, ph: nums.ph,
        temperature: nums.temperature, humidity: nums.humidity, rainfall: nums.rainfall,
        recommended_crop: preds[0].crop,
        confidence: preds[0].confidence,
        top_3: preds as any,
      });
      if (error) toast({ title: "Failed to save", description: error.message, variant: "destructive" });
    }
  };

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        <InputField label="Nitrogen (N)" icon={<FlaskConical className="h-4 w-4 text-primary" />} value={values.N} onChange={update("N")} min={0} max={140} unit="kg/ha" />
        <InputField label="Phosphorus (P)" icon={<FlaskConical className="h-4 w-4 text-primary" />} value={values.P} onChange={update("P")} min={5} max={145} unit="kg/ha" />
        <InputField label="Potassium (K)" icon={<FlaskConical className="h-4 w-4 text-primary" />} value={values.K} onChange={update("K")} min={5} max={205} unit="kg/ha" />
        <InputField label="Soil pH" icon={<Leaf className="h-4 w-4 text-primary" />} value={values.ph} onChange={update("ph")} min={3.5} max={9.5} unit="" />
        <InputField label="Temperature" icon={<Thermometer className="h-4 w-4 text-secondary" />} value={values.temperature} onChange={update("temperature")} min={8} max={45} unit="°C" />
        <InputField label="Humidity" icon={<Droplets className="h-4 w-4 text-secondary" />} value={values.humidity} onChange={update("humidity")} min={10} max={100} unit="%" />
        <InputField label="Rainfall" icon={<CloudRain className="h-4 w-4 text-secondary" />} value={values.rainfall} onChange={update("rainfall")} min={20} max={300} unit="mm" />
      </div>

      <Button onClick={handlePredict} size="lg" className="w-full sm:w-auto">
        <Leaf className="mr-2 h-5 w-5" /> Get Crop Recommendation
      </Button>

      {results && (
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 animate-fade-in-up">
          {results.map((r, i) => (
            <Card key={r.crop} className={`glass-card overflow-hidden ${i === 0 ? "ring-2 ring-primary animate-pulse-glow" : ""}`}>
              <CardContent className="p-5 text-center space-y-2">
                <span className="text-4xl">{r.emoji}</span>
                <p className="text-xs uppercase tracking-wider text-muted-foreground">
                  {i === 0 ? "Best Match" : `#${i + 1} Match`}
                </p>
                <h3 className="text-xl font-serif font-semibold text-foreground">{r.crop}</h3>
                <div className="flex items-center justify-center gap-2">
                  <div className="h-2 flex-1 rounded-full bg-muted overflow-hidden">
                    <div
                      className="h-full rounded-full bg-primary transition-all duration-700"
                      style={{ width: `${(r.confidence * 100).toFixed(0)}%` }}
                    />
                  </div>
                  <span className="text-sm font-semibold text-primary">
                    {(r.confidence * 100).toFixed(1)}%
                  </span>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
