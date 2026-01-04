import { Briefcase } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-muted/30 border-t py-12 mt-auto">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="space-y-4">
            <div className="flex items-center gap-2 font-display font-bold text-xl text-primary">
              <Briefcase className="h-6 w-6" />
              <span>JobBoard</span>
            </div>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Connecting the best talent with the world's most innovative companies.
            </p>
          </div>
          
          <div>
            <h3 className="font-semibold mb-4">For Candidates</h3>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><a href="/jobs" className="hover:text-primary">Browse Jobs</a></li>
              <li><a href="#" className="hover:text-primary">Career Advice</a></li>
              <li><a href="#" className="hover:text-primary">Salary Guide</a></li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold mb-4">For Employers</h3>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><a href="/jobs/post" className="hover:text-primary">Post a Job</a></li>
              <li><a href="/pricing" className="hover:text-primary">Pricing Plans</a></li>
              <li><a href="/dashboard" className="hover:text-primary">Dashboard</a></li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold mb-4">Legal</h3>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><a href="#" className="hover:text-primary">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-primary">Terms of Service</a></li>
            </ul>
          </div>
        </div>
        
        <div className="mt-12 pt-8 border-t text-center text-sm text-muted-foreground">
          © {new Date().getFullYear()} JobBoard. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
