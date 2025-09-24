import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Clock, Users, Globe, ChefHat } from "lucide-react";
import { Session } from "@/types";

interface StreamCardProps {
  session: Session;
  variant?: "live" | "upcoming" | "past";
}

export function StreamCard({ session, variant = "upcoming" }: StreamCardProps) {
  const isLive = variant === "live";
  const isPast = variant === "past";

  const getStatusColor = () => {
    if (isLive) return "bg-red-500";
    if (isPast) return "bg-gray-500";
    return "bg-green-500";
  };

  const getButtonText = () => {
    if (isLive) return "Join Live Session";
    if (isPast) return "View Recording";
    return "Set Reminder";
  };

  const getButtonVariant = () => {
    if (isLive) return "default";
    if (isPast) return "outline";
    return "secondary";
  };

  return (
    <Card className="bg-surface border-muted hover:shadow-overlay transition-shadow">
      <CardHeader>
        <div className="flex items-start justify-between">
          <div className="flex items-center gap-2">
            <Globe className="w-5 h-5 text-accent" />
            <Badge variant="secondary" className="text-xs">
              {session.cuisineType}
            </Badge>
          </div>
          <div className={`flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium text-white ${getStatusColor()}`}>
            <div className={`w-2 h-2 rounded-full ${isLive ? 'bg-white animate-pulse' : 'bg-current'}`} />
            {isLive ? "LIVE" : isPast ? "ENDED" : "UPCOMING"}
          </div>
        </div>
        <CardTitle className="text-lg font-heading">{session.title}</CardTitle>
        <CardDescription className="text-sm text-muted">
          {session.description}
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="flex items-center gap-4 mb-4">
          <div className="flex items-center gap-1 text-sm text-muted">
            <Clock className="w-4 h-4" />
            {isLive ? "Live now" : isPast ? "Ended" : new Date(session.startTime).toLocaleString()}
          </div>
          <div className="flex items-center gap-1 text-sm text-muted">
            <Users className="w-4 h-4" />
            {/* Mock viewer count - in real app this would come from session data */}
            {Math.floor(Math.random() * 100) + 10} viewers
          </div>
        </div>
        <div className="flex gap-2 mb-4">
          {session.tags.slice(0, 3).map((tag) => (
            <Badge key={tag} variant="outline" className="text-xs">
              {tag}
            </Badge>
          ))}
        </div>
        <Button className="w-full" variant={getButtonVariant()} size="lg">
          {isLive && <ChefHat className="w-4 h-4 mr-2" />}
          {getButtonText()}
        </Button>
      </CardContent>
    </Card>
  );
}

