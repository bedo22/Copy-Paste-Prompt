import { useJob } from "@/hooks/use-jobs";
import { useCreateApplication } from "@/hooks/use-applications";
import { useUser } from "@/hooks/use-user";
import { useRoute, Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { useToast } from "@/hooks/use-toast";
import { 
  Building2, 
  MapPin, 
  Clock, 
  DollarSign, 
  ArrowLeft,
  Share2,
  CheckCircle2,
  Briefcase,
  Globe
} from "lucide-react";
import { formatDistanceToNow } from "date-fns";
import { Loader2 } from "lucide-react";

export default function JobDetail() {
  const [match, params] = useRoute("/jobs/:id");
  const id = params?.id;
  
  const { data: job, isLoading } = useJob(id!);
  const { user } = useUser();
  const { mutate: apply, isPending } = useCreateApplication();
  const { toast } = useToast();

  if (isLoading) {
    return (
      <div className="flex h-[calc(100vh-4rem)] items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  if (!job) {
    return (
      <div className="flex flex-col items-center justify-center h-[calc(100vh-4rem)] gap-4">
        <h2 className="text-2xl font-bold">Job Not Found</h2>
        <Link href="/jobs">
          <Button variant="outline"><ArrowLeft className="mr-2 h-4 w-4" /> Back to Jobs</Button>
        </Link>
      </div>
    );
  }

  const handleApply = () => {
    if (!user) {
      toast({
        title: "Authentication Required",
        description: "Please login to apply for jobs.",
        variant: "destructive",
      });
      return;
    }

    apply(
      { jobId: job.id, userId: user.id },
      {
        onSuccess: () => {
          toast({
            title: "Application Submitted!",
            description: "Good luck! The employer has been notified.",
          });
        },
        onError: (err) => {
          toast({
            title: "Application Failed",
            description: err.message,
            variant: "destructive",
          });
        }
      }
    );
  };

  return (
    <div className="min-h-screen bg-muted/10 py-10">
      <div className="container mx-auto px-4 max-w-4xl">
        <Link href="/jobs" className="inline-flex items-center text-sm text-muted-foreground hover:text-primary mb-6 transition-colors">
          <ArrowLeft className="mr-2 h-4 w-4" />
          Back to all jobs
        </Link>

        <div className="grid gap-8">
          {/* Header Card */}
          <Card className="p-8 border-t-4 border-t-primary">
            <div className="flex flex-col md:flex-row justify-between gap-6">
              <div className="space-y-4 flex-1">
                <h1 className="text-3xl md:text-4xl font-display font-bold text-foreground">
                  {job.title}
                </h1>
                
                <div className="flex flex-wrap gap-4 text-sm text-muted-foreground">
                  <div className="flex items-center gap-1.5">
                    <Building2 className="h-4 w-4 text-primary" />
                    <span className="font-medium text-foreground">{job.companyName}</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <MapPin className="h-4 w-4" />
                    <span>{job.location} ({job.locationType})</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <Briefcase className="h-4 w-4" />
                    <span>{job.type}</span>
                  </div>
                  {job.createdAt && (
                    <div className="flex items-center gap-1.5">
                      <Clock className="h-4 w-4" />
                      <span>Posted {formatDistanceToNow(new Date(job.createdAt), { addSuffix: true })}</span>
                    </div>
                  )}
                </div>

                <div className="flex gap-2">
                  <Badge variant="secondary" className="px-3 py-1">
                    {job.type}
                  </Badge>
                  {job.salaryMin && job.salaryMax && (
                    <Badge variant="outline" className="px-3 py-1 border-green-200 text-green-700 bg-green-50">
                      <DollarSign className="h-3 w-3 mr-1" />
                      {(job.salaryMin / 1000).toFixed(0)}k - {(job.salaryMax / 1000).toFixed(0)}k
                    </Badge>
                  )}
                </div>
              </div>

              <div className="flex flex-col gap-3 min-w-[200px]">
                <Button 
                  size="lg" 
                  className="w-full text-lg shadow-lg shadow-primary/25 hover:shadow-primary/40 transition-all"
                  onClick={handleApply}
                  disabled={isPending}
                >
                  {isPending ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      Applying...
                    </>
                  ) : (
                    "Apply Now"
                  )}
                </Button>
                <Button variant="outline" className="w-full">
                  <Share2 className="mr-2 h-4 w-4" />
                  Share Job
                </Button>
              </div>
            </div>
          </Card>

          <div className="grid md:grid-cols-3 gap-8">
            {/* Main Content */}
            <div className="md:col-span-2 space-y-8">
              <section className="bg-card rounded-xl border p-6 md:p-8">
                <h3 className="text-xl font-bold font-display mb-4">Job Description</h3>
                <div className="prose prose-slate max-w-none text-muted-foreground">
                  <p>
                    We are looking for a talented {job.title} to join our team at {job.companyName}.
                    In this role, you will have the opportunity to work on exciting projects and make a real impact.
                  </p>
                  {/* Placeholder text since description isn't in schema, assuming generic description */}
                  <p className="mt-4">
                    The ideal candidate is passionate, collaborative, and ready to tackle complex challenges. 
                    You will work closely with cross-functional teams to deliver high-quality solutions.
                  </p>
                </div>
              </section>

              <section className="bg-card rounded-xl border p-6 md:p-8">
                <h3 className="text-xl font-bold font-display mb-4">Requirements</h3>
                <ul className="space-y-3">
                  {job.requirements?.map((req, idx) => (
                    <li key={idx} className="flex items-start gap-3 text-muted-foreground">
                      <CheckCircle2 className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                      <span>{req}</span>
                    </li>
                  ))}
                  {!job.requirements?.length && (
                    <li className="text-muted-foreground italic">No specific requirements listed.</li>
                  )}
                </ul>
              </section>
            </div>

            {/* Sidebar */}
            <aside className="space-y-6">
              <Card className="p-6">
                <h3 className="font-semibold mb-4">About the Company</h3>
                <div className="flex items-center gap-3 mb-4">
                  <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center">
                    <Building2 className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <p className="font-bold">{job.companyName}</p>
                    <Link href="#" className="text-xs text-primary hover:underline flex items-center">
                      Visit Website <Globe className="ml-1 h-3 w-3" />
                    </Link>
                  </div>
                </div>
                <p className="text-sm text-muted-foreground">
                  {job.companyName} is a leading innovator in the industry, committed to excellence and growth.
                </p>
              </Card>

              <Card className="p-6 bg-primary/5 border-primary/10">
                <h3 className="font-semibold mb-2">Safety Tip</h3>
                <p className="text-sm text-muted-foreground">
                  Do not provide sensitive bank information or pay any fees to apply. 
                  Report this job if you suspect anything suspicious.
                </p>
              </Card>
            </aside>
          </div>
        </div>
      </div>
    </div>
  );
}
