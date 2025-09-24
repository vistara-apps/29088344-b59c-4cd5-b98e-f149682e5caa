import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { StreamCard } from "@/components/StreamCard";
import { ChefHat } from "lucide-react";
import { Session } from "@/types";

// Mock data for demonstration
const mockSessions: Session[] = [
  {
    sessionId: "1",
    creatorId: "user1",
    title: "Authentic Italian Pasta Making",
    description: "Join Chef Marco for an authentic Italian pasta session featuring traditional techniques passed down through generations.",
    startTime: new Date(Date.now() + 30 * 60 * 1000), // 30 minutes from now
    liveStreamUrl: "https://example.com/stream1",
    cuisineType: "Italian",
    tags: ["pasta", "traditional", "authentic", "Mediterranean"],
  },
  {
    sessionId: "2",
    creatorId: "user2",
    title: "Bangkok Street Food Adventure",
    description: "Discover Bangkok's vibrant street food culture with local flavors and cooking techniques from Thailand.",
    startTime: new Date(), // Live now
    liveStreamUrl: "https://example.com/stream2",
    cuisineType: "Thai",
    tags: ["street-food", "spicy", "authentic", "Asian"],
  },
  {
    sessionId: "3",
    creatorId: "user3",
    title: "French Pastry Mastery",
    description: "Master the art of French pastry with Chef Elise. Learn the secrets of perfect croissants and éclairs.",
    startTime: new Date(Date.now() + 24 * 60 * 60 * 1000), // Tomorrow
    cuisineType: "French",
    tags: ["pastry", "baking", "desserts", "European"],
  },
  {
    sessionId: "4",
    creatorId: "user4",
    title: "Japanese Sushi Rolling",
    description: "Learn the art of sushi rolling from Master Tanaka. From nigiri to maki, master traditional Japanese techniques.",
    startTime: new Date(Date.now() + 2 * 60 * 60 * 1000), // 2 hours from now
    cuisineType: "Japanese",
    tags: ["sushi", "seafood", "traditional", "Asian"],
  },
  {
    sessionId: "5",
    creatorId: "user5",
    title: "Mexican Mole Sauce Secrets",
    description: "Unlock the secrets of authentic Mexican mole sauces with traditional recipes and cooking methods.",
    startTime: new Date(Date.now() + 3 * 60 * 60 * 1000), // 3 hours from now
    cuisineType: "Mexican",
    tags: ["mole", "sauce", "traditional", "Latin-American"],
  },
  {
    sessionId: "6",
    creatorId: "user6",
    title: "Indian Curry Cooking",
    description: "Experience the rich flavors of Indian cuisine with authentic curry recipes from different regions.",
    startTime: new Date(Date.now() + 6 * 60 * 60 * 1000), // 6 hours from now
    cuisineType: "Indian",
    tags: ["curry", "spices", "vegetarian", "Asian"],
  },
];

export default function Home() {
  const liveSessions = mockSessions.filter(session => {
    const now = new Date();
    const sessionTime = new Date(session.startTime);
    return Math.abs(now.getTime() - sessionTime.getTime()) < 60 * 60 * 1000; // Within 1 hour
  });

  const upcomingSessions = mockSessions.filter(session => {
    const now = new Date();
    const sessionTime = new Date(session.startTime);
    return sessionTime > now && sessionTime.getTime() - now.getTime() > 60 * 60 * 1000; // More than 1 hour away
  });

  return (
    <div className="min-h-screen bg-background p-6">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="flex items-center justify-center gap-3 mb-4">
            <ChefHat className="w-12 h-12 text-primary" />
            <h1 className="text-5xl font-display font-bold text-foreground">
              Culinary Clicks
            </h1>
          </div>
          <p className="text-xl text-muted font-body">
            Share, experience, and learn global recipes live.
          </p>
        </div>

        {/* Live Sessions */}
        {liveSessions.length > 0 && (
          <section className="mb-12">
            <h2 className="text-2xl font-heading font-semibold mb-6 text-foreground">
              🔴 Live Now
            </h2>
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {liveSessions.map((session) => (
                <StreamCard key={session.sessionId} session={session} variant="live" />
              ))}
            </div>
          </section>
        )}

        {/* Upcoming Sessions */}
        <section className="mb-12">
          <h2 className="text-2xl font-heading font-semibold mb-6 text-foreground">
            📅 Upcoming Sessions
          </h2>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {upcomingSessions.map((session) => (
              <StreamCard key={session.sessionId} session={session} variant="upcoming" />
            ))}
          </div>
        </section>

        {/* Create Session CTA */}
        <div className="text-center mt-12">
          <Card className="bg-primary/10 border-primary/20">
            <CardContent className="p-8">
              <ChefHat className="w-16 h-16 text-primary mx-auto mb-4" />
              <h2 className="text-2xl font-heading font-semibold mb-2">
                Ready to Share Your Culinary Passion?
              </h2>
              <p className="text-muted mb-6">
                Host your own live cooking session and connect with food lovers worldwide.
              </p>
              <Button size="lg" className="bg-primary hover:bg-primary/90">
                Create Session
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
