import { type Job } from "@shared/schema";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { MapPin, Building2, Clock, DollarSign } from "lucide-react";
import { Link } from "wouter";
import { formatDistanceToNow } from "date-fns";

interface JobCardProps {
  job: Job;
}

export function JobCard({ job }: JobCardProps) {
  return (
    <Link href={`/jobs/${job.id}`} className="block h-full">
      <Card className="h-full p-6 cursor-pointer card-hover border-border/60 bg-card/50 backdrop-blur-sm group">
        <div className="flex flex-col h-full justify-between">
          <div className="space-y-4">
            <div className="flex items-start justify-between">
              <div className="space-y-1">
                <h3 className="font-display font-bold text-lg leading-tight group-hover:text-primary transition-colors line-clamp-2">
                  {job.title}
                </h3>
                <div className="flex items-center text-sm text-muted-foreground gap-2">
                  <Building2 className="h-3.5 w-3.5" />
                  <span className="font-medium">{job.companyName}</span>
                </div>
              </div>
              {job.createdAt && (
                <span className="text-xs text-muted-foreground whitespace-nowrap bg-muted px-2 py-1 rounded-full">
                  {formatDistanceToNow(new Date(job.createdAt), { addSuffix: true })}
                </span>
              )}
            </div>

            <div className="flex flex-wrap gap-2">
              <Badge variant="secondary" className="font-normal">
                {job.type}
              </Badge>
              <Badge variant="outline" className="font-normal">
                {job.locationType}
              </Badge>
              {job.salaryMin && job.salaryMax && (
                <Badge variant="secondary" className="font-normal bg-green-50 text-green-700 hover:bg-green-100 border-green-200">
                  ${(job.salaryMin / 1000).toFixed(0)}k - ${(job.salaryMax / 1000).toFixed(0)}k
                </Badge>
              )}
            </div>
          </div>

          <div className="mt-6 pt-4 border-t flex items-center justify-between text-sm text-muted-foreground">
            <div className="flex items-center gap-1.5">
              <MapPin className="h-4 w-4" />
              <span>{job.location}</span>
            </div>
            <Button variant="ghost" size="sm" className="group-hover:translate-x-1 transition-transform -mr-2">
              View Details →
            </Button>
          </div>
        </div>
      </Card>
    </Link>
  );
}
