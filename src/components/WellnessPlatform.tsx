import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Heart, Smile, Frown, Meh, Sun, CloudRain, Activity, TrendingUp } from "lucide-react";
import heroImage from "@/assets/wellness-hero.jpg";

const WellnessPlatform = () => {
  const [currentMood, setCurrentMood] = useState<string>("");

  const moods = [
    { icon: <Sun className="w-6 h-6" />, label: "Energetic", value: "energetic", color: "wellness-energy" },
    { icon: <Smile className="w-6 h-6" />, label: "Happy", value: "happy", color: "primary" },
    { icon: <Heart className="w-6 h-6" />, label: "Calm", value: "calm", color: "wellness-calm" },
    { icon: <Meh className="w-6 h-6" />, label: "Neutral", value: "neutral", color: "muted" },
    { icon: <Frown className="w-6 h-6" />, label: "Low", value: "low", color: "accent" },
    { icon: <CloudRain className="w-6 h-6" />, label: "Stressed", value: "stressed", color: "destructive" }
  ];

  const wellnessRecommendations = [
    {
      title: "5-Minute Breathing Exercise",
      description: "Quick relaxation technique to reduce stress and anxiety",
      duration: "5 min",
      type: "Mindfulness"
    },
    {
      title: "Nature Walk Challenge",
      description: "Spend 10 minutes outdoors to boost your mood naturally",
      duration: "10 min", 
      type: "Physical"
    },
    {
      title: "Gratitude Journal",
      description: "Write down 3 things you're grateful for today",
      duration: "3 min",
      type: "Reflection"
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-wellness-calm/20 to-wellness-focus/30">
      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div 
          className="absolute inset-0 bg-cover bg-center opacity-20"
          style={{ backgroundImage: `url(${heroImage})` }}
        />
        <div className="relative container mx-auto px-6 py-20 text-center">
          <h1 className="text-5xl font-bold bg-gradient-to-r from-primary via-primary-glow to-accent bg-clip-text text-transparent mb-6">
            Your Wellness Journey Starts Here
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto mb-8">
            Track your mental health, discover personalized wellness strategies, and build healthier habits with our AI-powered platform.
          </p>
          <Button variant="wellness" size="lg" className="text-lg px-8 py-6 h-auto">
            Start Your Check-In Today
          </Button>
        </div>
      </section>

      {/* Main Dashboard */}
      <div className="container mx-auto px-6 py-12 space-y-12">
        
        {/* Daily Check-in */}
        <Card className="shadow-wellness border-0 bg-gradient-to-r from-card via-wellness-calm/10 to-wellness-focus/10">
          <CardHeader className="text-center">
            <CardTitle className="text-2xl flex items-center justify-center gap-2">
              <Activity className="w-6 h-6 text-primary" />
              Daily Wellness Check-In
            </CardTitle>
            <CardDescription>How are you feeling today? Your input helps us provide better support.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
              {moods.map((mood) => (
                <Button
                  key={mood.value}
                  variant={currentMood === mood.value ? "wellness" : "calm"}
                  className="flex-col h-20 gap-2 transition-all duration-300"
                  onClick={() => setCurrentMood(mood.value)}
                >
                  {mood.icon}
                  <span className="text-xs">{mood.label}</span>
                </Button>
              ))}
            </div>
            
            {currentMood && (
              <div className="text-center p-4 bg-wellness-calm/20 rounded-lg border border-wellness-calm/30">
                <p className="text-foreground">
                  Thank you for sharing! You selected: <Badge variant="secondary">{currentMood}</Badge>
                </p>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Wellness Overview */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          
          {/* Mood Trends */}
          <Card className="shadow-soft">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <TrendingUp className="w-5 h-5 text-primary" />
                Wellness Trends
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <div className="flex justify-between text-sm mb-2">
                  <span>Overall Wellness</span>
                  <span>78%</span>
                </div>
                <Progress value={78} className="h-2" />
              </div>
              <div>
                <div className="flex justify-between text-sm mb-2">
                  <span>Sleep Quality</span>
                  <span>85%</span>
                </div>
                <Progress value={85} className="h-2" />
              </div>
              <div>
                <div className="flex justify-between text-sm mb-2">
                  <span>Stress Level</span>
                  <span>32%</span>
                </div>
                <Progress value={32} className="h-2" />
              </div>
            </CardContent>
          </Card>

          {/* Weekly Summary */}
          <Card className="shadow-soft">
            <CardHeader>
              <CardTitle>This Week's Summary</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex justify-between items-center">
                <span>Check-ins completed</span>
                <Badge>5/7</Badge>
              </div>
              <div className="flex justify-between items-center">
                <span>Mindfulness minutes</span>
                <Badge variant="secondary">42 min</Badge>
              </div>
              <div className="flex justify-between items-center">
                <span>Wellness goals met</span>
                <Badge>3/4</Badge>
              </div>
            </CardContent>
          </Card>

          {/* Quick Actions */}
          <Card className="shadow-soft">
            <CardHeader>
              <CardTitle>Quick Wellness Actions</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <Button variant="calm" className="w-full justify-start">
                <Heart className="w-4 h-4 mr-2" />
                Start Meditation
              </Button>
              <Button variant="calm" className="w-full justify-start">
                <Activity className="w-4 h-4 mr-2" />
                Log Exercise
              </Button>
              <Button variant="calm" className="w-full justify-start">
                <Sun className="w-4 h-4 mr-2" />
                Set Daily Goal
              </Button>
            </CardContent>
          </Card>
        </div>

        {/* Personalized Recommendations */}
        <Card className="shadow-wellness">
          <CardHeader>
            <CardTitle>Personalized Wellness Recommendations</CardTitle>
            <CardDescription>Based on your recent check-ins and wellness patterns</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {wellnessRecommendations.map((rec, index) => (
                <div key={index} className="p-4 bg-wellness-calm/10 rounded-lg border border-wellness-calm/30 hover:border-primary/30 transition-all duration-300">
                  <div className="flex justify-between items-start mb-3">
                    <h3 className="font-medium">{rec.title}</h3>
                    <Badge variant="outline" className="text-xs">{rec.type}</Badge>
                  </div>
                  <p className="text-sm text-muted-foreground mb-3">{rec.description}</p>
                  <div className="flex justify-between items-center">
                    <span className="text-xs text-muted-foreground">{rec.duration}</span>
                    <Button variant="ghost" size="sm">Try Now</Button>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default WellnessPlatform;