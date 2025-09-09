import Layout from '@/components/layout/Layout';
import { MapPin, Globe, Users, Building } from 'lucide-react';
import backgroundWoman from '@/assets/background-woman.png';

const Coverage = () => {
  const regions = [
    {
      name: "Eastern Africa",
      countries: ["Kenya", "Tanzania", "Uganda", "Rwanda", "Burundi", "Ethiopia", "Somalia"],
      focus: "Traditional medicine and agricultural practices"
    },
    {
      name: "Western Africa", 
      countries: ["Nigeria", "Ghana", "Senegal", "Mali", "Burkina Faso", "Niger", "Guinea"],
      focus: "Governance systems and textile traditions"
    },
    {
      name: "Southern Africa",
      countries: ["South Africa", "Zimbabwe", "Botswana", "Namibia", "Zambia", "Lesotho"],
      focus: "Mining knowledge and environmental conservation"
    },
    {
      name: "Central Africa",
      countries: ["Cameroon", "Chad", "Central African Republic", "Democratic Republic of Congo"],
      focus: "Forest management and traditional healing"
    },
    {
      name: "Northern Africa",
      countries: ["Egypt", "Libya", "Tunisia", "Algeria", "Morocco", "Sudan"],
      focus: "Desert agriculture and ancient wisdom traditions"
    }
  ];

  return (
    <Layout>
      <div className="container mx-auto px-6 py-12">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12 animate-fade-in">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">
              <span className="gradient-text">Geographical Coverage</span>
            </h1>
            <p className="text-xl text-muted-foreground">
              Our reach across the African continent
            </p>
          </div>

          {/* Hero Image Section */}
          <div className="mb-12 animate-fade-in-up">
            <div className="relative">
              <img 
                src={backgroundWoman} 
                alt="African woman representing diverse communities across the continent"
                className="rounded-2xl shadow-card w-full h-[350px] object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent rounded-2xl" />
              <div className="absolute bottom-6 left-6 right-6">
                <div className="bg-white/90 backdrop-blur-md rounded-xl p-6">
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">
                    Connecting Communities Across Africa
                  </h3>
                  <p className="text-gray-700 text-sm leading-relaxed">
                    Our network spans all African regions, working with diverse communities to preserve their unique knowledge systems
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Overview Stats */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-12">
            <div className="bg-card/30 backdrop-blur-sm rounded-2xl p-6 border border-border/50 shadow-card text-center animate-fade-in-up">
              <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center mx-auto mb-4">
                <Globe className="w-6 h-6 text-primary" />
              </div>
              <h3 className="text-2xl font-bold text-primary mb-2">54</h3>
              <p className="text-muted-foreground">African Countries</p>
            </div>

            <div className="bg-card/30 backdrop-blur-sm rounded-2xl p-6 border border-border/50 shadow-card text-center animate-fade-in-up">
              <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center mx-auto mb-4">
                <MapPin className="w-6 h-6 text-primary" />
              </div>
              <h3 className="text-2xl font-bold text-primary mb-2">5</h3>
              <p className="text-muted-foreground">Major Regions</p>
            </div>

            <div className="bg-card/30 backdrop-blur-sm rounded-2xl p-6 border border-border/50 shadow-card text-center animate-fade-in-up">
              <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center mx-auto mb-4">
                <Users className="w-6 h-6 text-primary" />
              </div>
              <h3 className="text-2xl font-bold text-primary mb-2">1000+</h3>
              <p className="text-muted-foreground">Communities</p>
            </div>

            <div className="bg-card/30 backdrop-blur-sm rounded-2xl p-6 border border-border/50 shadow-card text-center animate-fade-in-up">
              <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center mx-auto mb-4">
                <Building className="w-6 h-6 text-primary" />
              </div>
              <h3 className="text-2xl font-bold text-primary mb-2">50+</h3>
              <p className="text-muted-foreground">Partner Institutions</p>
            </div>
          </div>

          {/* Regional Coverage */}
          <div className="space-y-6">
            {regions.map((region, index) => (
              <div 
                key={index} 
                className="bg-card/30 backdrop-blur-sm rounded-2xl p-8 border border-border/50 shadow-card animate-fade-in-up"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="flex items-center mb-4">
                  <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center mr-4">
                    <MapPin className="w-6 h-6 text-primary" />
                  </div>
                  <h3 className="text-2xl font-bold text-primary">{region.name}</h3>
                </div>
                
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <h4 className="text-lg font-semibold text-accent mb-3">Countries Covered</h4>
                    <div className="flex flex-wrap gap-2">
                      {region.countries.map((country, idx) => (
                        <span 
                          key={idx} 
                          className="px-3 py-1 bg-primary/10 text-primary rounded-full text-sm border border-primary/20"
                        >
                          {country}
                        </span>
                      ))}
                    </div>
                  </div>
                  
                  <div>
                    <h4 className="text-lg font-semibold text-accent mb-3">Key Focus Areas</h4>
                    <p className="text-muted-foreground leading-relaxed">{region.focus}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="bg-card/30 backdrop-blur-sm rounded-2xl p-8 border border-border/50 shadow-card animate-fade-in-up mt-12">
            <h2 className="text-2xl font-semibold text-primary mb-4">Expanding Network</h2>
            <p className="text-muted-foreground leading-relaxed">
              AIIKS continues to expand its geographical coverage through strategic partnerships with 
              universities, research institutions, government agencies, and community organizations 
              across Africa. Our network approach ensures that we can effectively document, preserve, 
              and promote indigenous knowledge systems while respecting local customs and intellectual 
              property rights.
            </p>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default Coverage;