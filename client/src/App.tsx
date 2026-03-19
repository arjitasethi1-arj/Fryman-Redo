import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { HelmetProvider } from "react-helmet-async";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/not-found";
import Home from "@/pages/home";
import Contact from "@/pages/contact";
import PracticeAreas from "@/pages/practice-areas";
import PracticeAreaDetail from "@/pages/practice-area-detail";
import AttorneyDetail from "@/pages/attorney-detail";
import Blog from "@/pages/blog";
import BlogPost from "@/pages/blog-post";
import Litigation from "@/pages/litigation";
import Corporate from "@/pages/corporate";
import FAQ from "@/pages/faq";
import FractionalGC from "@/pages/fractional-gc";

function Router() {
  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route path="/contact" component={Contact} />
      <Route path="/contact-us" component={Contact} />
      <Route path="/litigation" component={Litigation} />
      <Route path="/corporate" component={Corporate} />
      <Route path="/fractional-general-counsel" component={FractionalGC} />
      <Route path="/practice-areas" component={PracticeAreas} />
      <Route path="/practice-areas/:slug" component={PracticeAreaDetail} />
      <Route path="/attorneys/:slug" component={AttorneyDetail} />
      <Route path="/blog" component={Blog} />
      <Route path="/blog/:slug" component={BlogPost} />
      <Route path="/faq" component={FAQ} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <HelmetProvider>
      <QueryClientProvider client={queryClient}>
        <TooltipProvider>
          <Toaster />
          <Router />
        </TooltipProvider>
      </QueryClientProvider>
    </HelmetProvider>
  );
}

export default App;
