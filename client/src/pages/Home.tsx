import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { Search, Briefcase, TrendingUp, Users } from "lucide-react";
import { motion } from "framer-motion";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="relative py-20 lg:py-32 overflow-hidden bg-grid-pattern">
        {/* Abstract shapes */}
        <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/2 w-[600px] h-[600px] bg-primary/5 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 translate-y-1/2 -translate-x-1/2 w-[500px] h-[500px] bg-blue-400/5 rounded-full blur-3xl" />

        <div className="container mx-auto px-4 relative z-10 text-center">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-6xl lg:text-7xl font-display font-bold tracking-tight text-foreground mb-6"
          >
            Find your dream job <br />
            <span className="text-gradient">build your future.</span>
          </motion.h1>
          
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-10"
          >
            Thousands of jobs in the leading companies are waiting for you. 
            Connect with top employers and start your journey today.
          </motion.p>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <Link href="/jobs">
              <Button size="lg" className="h-12 px-8 text-lg shadow-xl shadow-primary/20 hover:shadow-primary/30 transition-all rounded-full">
                <Search className="mr-2 h-5 w-5" />
                Browse Jobs
              </Button>
            </Link>
            <Link href="/jobs/post">
              <Button size="lg" variant="outline" className="h-12 px-8 text-lg rounded-full bg-background/50 backdrop-blur-sm">
                Post a Job
              </Button>
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 border-y bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="flex flex-col items-center text-center p-6 bg-background rounded-2xl border shadow-sm">
              <div className="h-12 w-12 bg-primary/10 text-primary rounded-xl flex items-center justify-center mb-4">
                <Briefcase className="h-6 w-6" />
              </div>
              <h3 className="text-3xl font-bold font-display">25K+</h3>
              <p className="text-muted-foreground mt-1">Active Job Vacancies</p>
            </div>
            <div className="flex flex-col items-center text-center p-6 bg-background rounded-2xl border shadow-sm">
              <div className="h-12 w-12 bg-blue-500/10 text-blue-500 rounded-xl flex items-center justify-center mb-4">
                <Users className="h-6 w-6" />
              </div>
              <h3 className="text-3xl font-bold font-display">1M+</h3>
              <p className="text-muted-foreground mt-1">Candidates Hired</p>
            </div>
            <div className="flex flex-col items-center text-center p-6 bg-background rounded-2xl border shadow-sm">
              <div className="h-12 w-12 bg-indigo-500/10 text-indigo-500 rounded-xl flex items-center justify-center mb-4">
                <TrendingUp className="h-6 w-6" />
              </div>
              <h3 className="text-3xl font-bold font-display">500+</h3>
              <p className="text-muted-foreground mt-1">Verified Companies</p>
            </div>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-display font-bold mb-12">Popular Categories</h2>
          <div className="flex flex-wrap justify-center gap-4">
            {['Software Engineering', 'Product Management', 'Design', 'Marketing', 'Sales', 'Customer Success', 'Finance', 'HR'].map((cat) => (
              <Link key={cat} href={`/jobs?search=${cat}`}>
                <div className="px-6 py-3 rounded-full border hover:border-primary hover:text-primary hover:bg-primary/5 transition-all cursor-pointer font-medium text-muted-foreground">
                  {cat}
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
