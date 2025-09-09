import Layout from '@/components/layout/Layout';
import { Building, Users, User, ChevronDown } from 'lucide-react';

const Organogram = () => {
  return (
    <Layout>
      <div className="container mx-auto px-6 py-12">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12 animate-fade-in">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">
              <span className="gradient-text">AIIKS Organogram</span>
            </h1>
            <p className="text-xl text-muted-foreground">
              Our organizational structure and hierarchy
            </p>
          </div>

          {/* Organizational Chart */}
          <div className="space-y-8 animate-fade-in-up">
            {/* Board Level */}
            <div className="text-center">
              <div className="bg-card/30 backdrop-blur-sm rounded-2xl p-6 border border-border/50 shadow-card inline-block">
                <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center mx-auto mb-3">
                  <Building className="w-6 h-6 text-primary" />
                </div>
                <h3 className="text-xl font-bold text-primary">Board of Directors</h3>
                <p className="text-muted-foreground text-sm">Governance & Strategic Oversight</p>
              </div>
            </div>

            <div className="flex justify-center">
              <ChevronDown className="w-8 h-8 text-primary/50" />
            </div>

            {/* Executive Level */}
            <div className="text-center">
              <div className="bg-card/30 backdrop-blur-sm rounded-2xl p-6 border border-border/50 shadow-card inline-block">
                <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center mx-auto mb-3">
                  <User className="w-6 h-6 text-primary" />
                </div>
                <h3 className="text-xl font-bold text-primary">Executive Director</h3>
                <p className="text-muted-foreground text-sm">Overall Leadership & Management</p>
              </div>
            </div>

            <div className="flex justify-center">
              <ChevronDown className="w-8 h-8 text-primary/50" />
            </div>

            {/* Department Level */}
            <div className="grid md:grid-cols-3 gap-8">
              <div className="text-center">
                <div className="bg-card/30 backdrop-blur-sm rounded-2xl p-6 border border-border/50 shadow-card">
                  <div className="w-12 h-12 rounded-full bg-accent/20 flex items-center justify-center mx-auto mb-3">
                    <Users className="w-6 h-6 text-accent" />
                  </div>
                  <h3 className="text-lg font-bold text-accent mb-2">Research Department</h3>
                  <p className="text-muted-foreground text-sm mb-4">Knowledge Documentation & Research</p>
                  <div className="space-y-2 text-sm">
                    <div className="bg-background/30 rounded p-2">Research Manager</div>
                    <div className="bg-background/30 rounded p-2">Senior Researchers</div>
                    <div className="bg-background/30 rounded p-2">Research Associates</div>
                  </div>
                </div>
              </div>

              <div className="text-center">
                <div className="bg-card/30 backdrop-blur-sm rounded-2xl p-6 border border-border/50 shadow-card">
                  <div className="w-12 h-12 rounded-full bg-accent/20 flex items-center justify-center mx-auto mb-3">
                    <Building className="w-6 h-6 text-accent" />
                  </div>
                  <h3 className="text-lg font-bold text-accent mb-2">Operations Department</h3>
                  <p className="text-muted-foreground text-sm mb-4">Administrative & Operational Support</p>
                  <div className="space-y-2 text-sm">
                    <div className="bg-background/30 rounded p-2">Operations Manager</div>
                    <div className="bg-background/30 rounded p-2">Program Coordinators</div>
                    <div className="bg-background/30 rounded p-2">Administrative Staff</div>
                  </div>
                </div>
              </div>

              <div className="text-center">
                <div className="bg-card/30 backdrop-blur-sm rounded-2xl p-6 border border-border/50 shadow-card">
                  <div className="w-12 h-12 rounded-full bg-accent/20 flex items-center justify-center mx-auto mb-3">
                    <Users className="w-6 h-6 text-accent" />
                  </div>
                  <h3 className="text-lg font-bold text-accent mb-2">Outreach Department</h3>
                  <p className="text-muted-foreground text-sm mb-4">Community Engagement & Partnerships</p>
                  <div className="space-y-2 text-sm">
                    <div className="bg-background/30 rounded p-2">Outreach Manager</div>
                    <div className="bg-background/30 rounded p-2">Community Liaisons</div>
                    <div className="bg-background/30 rounded p-2">Partnership Officers</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Advisory Bodies */}
            <div className="mt-12">
              <h2 className="text-2xl font-semibold text-primary text-center mb-6">Advisory Bodies</h2>
              <div className="grid md:grid-cols-2 gap-6">
                <div className="bg-card/30 backdrop-blur-sm rounded-2xl p-6 border border-border/50 shadow-card">
                  <h3 className="text-lg font-bold text-primary mb-3">Scientific Advisory Committee</h3>
                  <p className="text-muted-foreground text-sm">
                    Provides guidance on research priorities, methodologies, and scientific standards 
                    for indigenous knowledge documentation and validation.
                  </p>
                </div>

                <div className="bg-card/30 backdrop-blur-sm rounded-2xl p-6 border border-border/50 shadow-card">
                  <h3 className="text-lg font-bold text-primary mb-3">Community Advisory Panel</h3>
                  <p className="text-muted-foreground text-sm">
                    Represents various African communities and ensures that research and programs 
                    align with community needs and cultural protocols.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default Organogram;