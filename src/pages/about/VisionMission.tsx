import Layout from '@/components/layout/Layout';
import { Target, Eye, CheckCircle } from 'lucide-react';
import campusLife from '@/assets/campus-life.jpg';

const VisionMission = () => {
  const objectives = [
    "To promote research and documentation of African Indigenous Knowledge Systems",
    "To facilitate the integration of indigenous knowledge with formal education systems",
    "To support the commercialization of indigenous knowledge products",
    "To protect indigenous intellectual property rights",
    "To build capacity in indigenous knowledge research and development",
    "To foster collaboration between traditional knowledge holders and researchers"
  ];

  return (
    <Layout>
      <div className="container mx-auto px-6 py-12">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12 animate-fade-in">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">
              <span className="gradient-text">Vision, Mission & Objectives</span>
            </h1>
            <p className="text-xl text-muted-foreground">
              Our guiding principles and strategic direction
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-12">
            {/* Image Section */}
            <div className="animate-slide-in-right">
              <img 
                src={campusLife} 
                alt="African students and scholars in academic setting"
                className="rounded-2xl shadow-card w-full h-[400px] object-cover"
              />
              <div className="mt-4 bg-card/30 backdrop-blur-sm rounded-lg p-4 border border-border/50">
                <p className="text-muted-foreground text-sm leading-relaxed">
                  Empowering the next generation of African scholars through indigenous knowledge systems
                </p>
              </div>
            </div>

            {/* Vision */}
            <div className="bg-card/30 backdrop-blur-sm rounded-2xl p-8 border border-border/50 shadow-card animate-fade-in-up">
              <div className="flex items-center mb-6">
                <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center mr-4">
                  <Eye className="w-6 h-6 text-primary" />
                </div>
                <h2 className="text-3xl font-bold text-primary">Vision</h2>
              </div>
              <p className="text-lg text-muted-foreground leading-relaxed">
                An African Indigenous Knowledge Hub for the Advancement of African Scholarship 
                and Restoration of African Dignity.
              </p>
            </div>
          </div>

          <div className="space-y-8">

            {/* Mission */}
            <div className="bg-card/30 backdrop-blur-sm rounded-2xl p-8 border border-border/50 shadow-card animate-fade-in-up">
              <div className="flex items-center mb-6">
                <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center mr-4">
                  <Target className="w-6 h-6 text-primary" />
                </div>
                <h2 className="text-3xl font-bold text-primary">Mission</h2>
              </div>
              <p className="text-lg text-muted-foreground leading-relaxed">
                To promote and support the contribution of African Indigenous Knowledge Systems 
                to the global pool of knowledge through research, documentation, preservation, 
                and sustainable development initiatives.
              </p>
            </div>

            {/* Objectives */}
            <div className="bg-card/30 backdrop-blur-sm rounded-2xl p-8 border border-border/50 shadow-card animate-fade-in-up">
              <div className="flex items-center mb-6">
                <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center mr-4">
                  <CheckCircle className="w-6 h-6 text-primary" />
                </div>
                <h2 className="text-3xl font-bold text-primary">Objectives</h2>
              </div>
              <div className="grid gap-4">
                {objectives.map((objective, index) => (
                  <div key={index} className="flex items-start space-x-3">
                    <div className="w-6 h-6 rounded-full bg-accent/20 flex items-center justify-center flex-shrink-0 mt-1">
                      <span className="text-accent text-sm font-bold">{index + 1}</span>
                    </div>
                    <p className="text-muted-foreground leading-relaxed">{objective}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default VisionMission;