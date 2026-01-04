import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

// Pages
import Home from "@/pages/Home";
import JobsList from "@/pages/JobsList";
import JobDetail from "@/pages/JobDetail";
import Login from "@/pages/Login";
import PostJob from "@/pages/PostJob";
import Dashboard from "@/pages/Dashboard";
import Pricing from "@/pages/Pricing";
import Applicants from "@/pages/Applicants";
import NotFound from "@/pages/not-found";

function Router() {
  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route path="/jobs" component={JobsList} />
      <Route path="/jobs/post" component={PostJob} />
      <Route path="/jobs/:id" component={JobDetail} />
      <Route path="/pricing" component={Pricing} />
      <Route path="/login" component={Login} />
      <Route path="/signup" component={Login} /> {/* Reuse Login for now */}
      <Route path="/dashboard" component={Dashboard} />
      <Route path="/dashboard/applicants/:jobId" component={Applicants} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <div className="flex flex-col min-h-screen font-body">
          <Navbar />
          <main className="flex-grow">
            <Router />
          </main>
          <Footer />
        </div>
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
