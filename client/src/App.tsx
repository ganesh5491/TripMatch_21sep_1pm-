import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import Navigation from "@/components/Navigation";
import ThemeToggle from "@/components/ThemeToggle";
import Footer from "@/components/Footer";
import Home from "@/pages/Home";
import Discover from "@/pages/Discover";
import Match from "@/pages/Match";
import Chat from "@/pages/Chat";
import MyTrips from "@/pages/MyTrips";
import Profile from "@/pages/Profile";
import NotFound from "@/pages/not-found";

function Router() {
  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route path="/discover" component={Discover} />
      <Route path="/match" component={Match} />
      <Route path="/chat" component={Chat} />
      <Route path="/trips" component={MyTrips} />
      <Route path="/profile" component={Profile} />
      {/* Fallback to 404 */}
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  // Mock current user - in real app this would come from auth context
  const currentUser = {
    name: "Alex Chen",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face"
  };

  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <div className="min-h-screen bg-background text-foreground">
          <Navigation user={currentUser} />
          
          <main>
            <Router />
          </main>
          
          <Footer />
          
          {/* Floating Theme Toggle */}
          <div className="fixed bottom-6 right-6 z-50">
            <ThemeToggle />
          </div>
        </div>
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
