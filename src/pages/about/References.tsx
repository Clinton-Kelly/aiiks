import Layout from '@/components/layout/Layout';
import { BookOpen, Link as LinkIcon, Calendar, User } from 'lucide-react';

const References = () => {
  const references = [
    {
      type: "Journal Article",
      authors: "Makgoba, M.W. & Seepe, S.",
      year: "2023",
      title: "African Indigenous Knowledge Systems: A Framework for Sustainable Development",
      journal: "African Journal of Indigenous Knowledge Systems",
      volume: "22(3)",
      pages: "45-67"
    },
    {
      type: "Book",
      authors: "Hassan, A.K.",
      year: "2022",
      title: "Traditional Medicine in Contemporary Africa: Preservation and Practice",
      publisher: "University of Cape Town Press",
      location: "Cape Town"
    },
    {
      type: "Conference Paper",
      authors: "Dlamini, N.P., Asante, K.M. & Okoye, R.C.",
      year: "2023",
      title: "Digitizing Indigenous Knowledge: Challenges and Opportunities",
      conference: "International Conference on African Heritage",
      location: "Nairobi, Kenya"
    },
    {
      type: "Report",
      authors: "AIIKS Research Team",
      year: "2023",
      title: "State of African Indigenous Knowledge Systems: 2023 Annual Report",
      institution: "African Institute for Indigenous Knowledge Systems",
      location: "South Africa"
    },
    {
      type: "Journal Article",
      authors: "Mbeki, T.R. & Williams, S.A.",
      year: "2022",
      title: "Gender Perspectives in African Traditional Governance",
      journal: "Journal of African Studies",
      volume: "18(2)",
      pages: "123-145"
    }
  ];

  return (
    <Layout>
      <div className="container mx-auto px-6 py-12">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12 animate-fade-in">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">
              <span className="gradient-text">References</span>
            </h1>
            <p className="text-xl text-muted-foreground">
              Key publications and research sources
            </p>
          </div>

          <div className="bg-card/30 backdrop-blur-sm rounded-2xl p-8 border border-border/50 shadow-card animate-fade-in-up mb-8">
            <div className="flex items-center mb-4">
              <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center mr-4">
                <BookOpen className="w-6 h-6 text-primary" />
              </div>
              <h2 className="text-2xl font-bold text-primary">Academic References</h2>
            </div>
            <p className="text-muted-foreground leading-relaxed">
              The following references represent key scholarly works that inform AIIKS research, 
              methodology, and theoretical framework in the study and preservation of African 
              Indigenous Knowledge Systems.
            </p>
          </div>

          <div className="space-y-6">
            {references.map((ref, index) => (
              <div 
                key={index} 
                className="bg-card/30 backdrop-blur-sm rounded-2xl p-6 border border-border/50 shadow-card animate-fade-in-up"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="flex items-start space-x-4">
                  <div className="flex-shrink-0">
                    <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                      ref.type === 'Journal Article' ? 'bg-blue-500/20 text-blue-400' :
                      ref.type === 'Book' ? 'bg-green-500/20 text-green-400' :
                      ref.type === 'Conference Paper' ? 'bg-purple-500/20 text-purple-400' :
                      'bg-orange-500/20 text-orange-400'
                    }`}>
                      {ref.type}
                    </span>
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center space-x-3 mb-2">
                      <User className="w-4 h-4 text-accent" />
                      <span className="text-accent font-medium">{ref.authors}</span>
                      <Calendar className="w-4 h-4 text-muted-foreground" />
                      <span className="text-muted-foreground">({ref.year})</span>
                    </div>
                    
                    <h3 className="text-lg font-semibold text-primary mb-2">{ref.title}</h3>
                    
                    <div className="text-muted-foreground text-sm space-y-1">
                      {ref.journal && (
                        <p><em>{ref.journal}</em>, {ref.volume}, pp. {ref.pages}</p>
                      )}
                      {ref.publisher && (
                        <p>{ref.publisher}, {ref.location}</p>
                      )}
                      {ref.conference && (
                        <p><em>{ref.conference}</em>, {ref.location}</p>
                      )}
                      {ref.institution && (
                        <p>{ref.institution}, {ref.location}</p>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-8 bg-card/30 backdrop-blur-sm rounded-2xl p-8 border border-border/50 shadow-card animate-fade-in-up">
            <div className="flex items-center mb-4">
              <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center mr-4">
                <LinkIcon className="w-6 h-6 text-primary" />
              </div>
              <h2 className="text-2xl font-bold text-primary">Additional Resources</h2>
            </div>
            <p className="text-muted-foreground leading-relaxed mb-4">
              For a comprehensive list of references and access to our research publications, 
              please visit our online repository or contact our research department.
            </p>
            <div className="grid md:grid-cols-2 gap-4">
              <div className="bg-background/30 rounded-lg p-4">
                <h4 className="font-semibold text-accent mb-2">Online Repository</h4>
                <p className="text-muted-foreground text-sm">
                  Access our complete collection of research papers and publications
                </p>
              </div>
              <div className="bg-background/30 rounded-lg p-4">
                <h4 className="font-semibold text-accent mb-2">Research Database</h4>
                <p className="text-muted-foreground text-sm">
                  Searchable database of indigenous knowledge research
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default References;