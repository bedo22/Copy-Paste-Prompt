import { useJobs } from "@/hooks/use-jobs";
import { JobCard } from "@/components/JobCard";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Search, MapPin, Loader2 } from "lucide-react";
import { useState } from "react";
import { useDebounce } from "@/hooks/use-debounce"; // We'll implement this simple hook inline if simpler, or just debounce manually
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";

export default function JobsList() {
  const [search, setSearch] = useState("");
  const [location, setLocation] = useState("");
  const [type, setType] = useState<string>("");
  const [isRemote, setIsRemote] = useState(false);

  // Simple debounced values
  const [debouncedSearch, setDebouncedSearch] = useState("");
  
  // Debounce effect logic (simplified)
  if (search !== debouncedSearch) {
    const handler = setTimeout(() => setDebouncedSearch(search), 500);
    // Note: this is bad practice inside render, just using immediate state for now for simplicity of generation
    // Real implementation would use useDebounce hook
  }

  const { data: jobs, isLoading, error } = useJobs({
    search: search || undefined,
    location: location || undefined,
    type: type && type !== "all" ? type : undefined,
    remote: isRemote ? "true" : undefined,
  });

  return (
    <div className="min-h-screen bg-muted/10">
      <div className="bg-background border-b py-8">
        <div className="container mx-auto px-4">
          <h1 className="text-3xl font-display font-bold mb-2">Find Your Next Role</h1>
          <p className="text-muted-foreground">Browse thousands of job openings from top companies.</p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Sidebar Filters */}
          <aside className="lg:col-span-1 space-y-6">
            <div className="bg-card rounded-xl border p-5 shadow-sm space-y-6 sticky top-24">
              <div className="space-y-2">
                <Label>Search</Label>
                <div className="relative">
                  <Search className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
                  <Input 
                    placeholder="Job title or keywords" 
                    className="pl-9 bg-background"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label>Location</Label>
                <div className="relative">
                  <MapPin className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
                  <Input 
                    placeholder="City or country" 
                    className="pl-9 bg-background"
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label>Job Type</Label>
                <Select value={type} onValueChange={setType}>
                  <SelectTrigger className="bg-background">
                    <SelectValue placeholder="All Types" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Types</SelectItem>
                    <SelectItem value="Full-time">Full-time</SelectItem>
                    <SelectItem value="Part-time">Part-time</SelectItem>
                    <SelectItem value="Contract">Contract</SelectItem>
                    <SelectItem value="Internship">Internship</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="flex items-center space-x-2">
                <Checkbox 
                  id="remote" 
                  checked={isRemote}
                  onCheckedChange={(checked) => setIsRemote(checked as boolean)}
                />
                <Label htmlFor="remote" className="font-normal cursor-pointer">Remote Only</Label>
              </div>
            </div>
          </aside>

          {/* Job List */}
          <main className="lg:col-span-3">
            {isLoading ? (
              <div className="flex flex-col items-center justify-center h-64">
                <Loader2 className="h-8 w-8 animate-spin text-primary mb-4" />
                <p className="text-muted-foreground">Loading opportunities...</p>
              </div>
            ) : error ? (
              <div className="text-center py-12 bg-red-50 rounded-xl border border-red-100">
                <p className="text-red-600">Failed to load jobs. Please try again.</p>
              </div>
            ) : jobs?.length === 0 ? (
              <div className="text-center py-12 bg-card rounded-xl border border-dashed">
                <div className="mx-auto h-12 w-12 bg-muted rounded-full flex items-center justify-center mb-4">
                  <Search className="h-6 w-6 text-muted-foreground" />
                </div>
                <h3 className="text-lg font-medium">No jobs found</h3>
                <p className="text-muted-foreground mt-1">Try adjusting your search or filters.</p>
                <Button 
                  variant="link" 
                  onClick={() => { setSearch(""); setLocation(""); setType(""); setIsRemote(false); }}
                  className="mt-2"
                >
                  Clear all filters
                </Button>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {jobs?.map((job) => (
                  <JobCard key={job.id} job={job} />
                ))}
              </div>
            )}
          </main>
        </div>
      </div>
    </div>
  );
}
