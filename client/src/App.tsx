import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/not-found";
import Home from "@/pages/home";
import Contact from "@/pages/contact";
import PracticeAreas from "@/pages/practice-areas";
import PracticeAreaDetail from "@/pages/practice-area-detail";
import AttorneyDetail from "@/pages/attorney-detail";

function Router() {
  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route path="/contact-us" component={Contact} />
      <Route path="/practice-areas" component={PracticeAreas} />
      <Route path="/practice-areas/:slug" component={PracticeAreaDetail} />
      <Route path="/attorneys/:slug" component={AttorneyDetail} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Router />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
