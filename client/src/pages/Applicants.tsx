import { useJobApplicants } from "@/hooks/use-applications";
import { useRoute } from "wouter";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Loader2, Mail, Calendar } from "lucide-react";
import { formatDistanceToNow } from "date-fns";

export default function Applicants() {
  const [match, params] = useRoute("/dashboard/applicants/:jobId");
  const jobId = params?.jobId;
  const { data: applicants, isLoading } = useJobApplicants(jobId!);

  if (isLoading) {
    return (
      <div className="flex h-screen items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-muted/10 p-6 md:p-8">
      <div className="container mx-auto max-w-4xl space-y-6">
        <div className="flex items-center justify-between">
          <h1 className="text-2xl font-display font-bold">Applicants</h1>
          <Badge variant="secondary">{applicants?.length || 0} Total</Badge>
        </div>

        <div className="grid gap-4">
          {applicants?.map(({ application, user }) => (
            <Card key={application.id} className="overflow-hidden">
              <CardContent className="p-6">
                <div className="flex items-start gap-4">
                  <Avatar className="h-12 w-12 border">
                    <AvatarImage src={user.avatarUrl || ""} />
                    <AvatarFallback>{user.username.slice(0, 2).toUpperCase()}</AvatarFallback>
                  </Avatar>
                  
                  <div className="flex-1 space-y-1">
                    <div className="flex items-center justify-between">
                      <h3 className="font-semibold text-lg">{user.fullName || user.username}</h3>
                      <Badge variant={
                        application.status === 'accepted' ? 'default' : 
                        application.status === 'rejected' ? 'destructive' : 'secondary'
                      }>
                        {application.status}
                      </Badge>
                    </div>
                    
                    <div className="flex items-center gap-4 text-sm text-muted-foreground">
                      <div className="flex items-center gap-1">
                        <Mail className="h-3.5 w-3.5" />
                        {user.email}
                      </div>
                      {application.appliedAt && (
                        <div className="flex items-center gap-1">
                          <Calendar className="h-3.5 w-3.5" />
                          Applied {formatDistanceToNow(new Date(application.appliedAt), { addSuffix: true })}
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}

          {applicants?.length === 0 && (
            <div className="text-center py-12 bg-card rounded-xl border border-dashed text-muted-foreground">
              No applicants found for this job yet.
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
