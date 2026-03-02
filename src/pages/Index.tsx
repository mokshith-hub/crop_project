import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Sprout, Beaker } from "lucide-react";
import heroImage from "@/assets/hero-farm.png";
import CropRecommendation from "@/components/CropRecommendation";
import FertilizerSuggestion from "@/components/FertilizerSuggestion";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      {/* Hero */}
      <header className="relative h-56 sm:h-64 overflow-hidden">
        <img src={heroImage} alt="Lush farmland at sunrise" className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-b from-foreground/60 to-foreground/80" />
        <div className="relative z-10 h-full flex flex-col items-center justify-center text-center px-4">
          <h1 className="text-3xl sm:text-4xl font-bold text-primary-foreground tracking-tight">
            🌾 Smart Crop Advisor
          </h1>
          <p className="mt-2 text-primary-foreground/80 max-w-lg text-sm sm:text-base">
            AI-powered crop recommendation &amp; fertilizer guidance for smarter farming decisions.
          </p>
        </div>
      </header>

      {/* Main */}
      <main className="container max-w-5xl -mt-8 relative z-20 pb-16">
        <Tabs defaultValue="crop" className="w-full">
          <TabsList className="grid w-full grid-cols-2 glass-card h-14 p-1">
            <TabsTrigger value="crop" className="flex items-center gap-2 text-sm data-[state=active]:bg-primary data-[state=active]:text-primary-foreground rounded-lg h-full">
              <Sprout className="h-4 w-4" /> Crop Recommendation
            </TabsTrigger>
            <TabsTrigger value="fertilizer" className="flex items-center gap-2 text-sm data-[state=active]:bg-primary data-[state=active]:text-primary-foreground rounded-lg h-full">
              <Beaker className="h-4 w-4" /> Fertilizer Suggestion
            </TabsTrigger>
          </TabsList>

          <div className="mt-6 glass-card rounded-xl p-6">
            <TabsContent value="crop" className="mt-0">
              <CropRecommendation />
            </TabsContent>
            <TabsContent value="fertilizer" className="mt-0">
              <FertilizerSuggestion />
            </TabsContent>
          </div>
        </Tabs>
      </main>
    </div>
  );
};

export default Index;
