import Layout from '@/components/layout/Layout';
import { Users, Equal, Target, TrendingUp } from 'lucide-react';

const Gender = () => {
  return (
    <Layout>
      <div className="container mx-auto px-6 py-12">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12 animate-fade-in">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">
              <span className="gradient-text">Gender Mainstreaming</span>
            </h1>
            <p className="text-xl text-muted-foreground">
              Promoting gender equality in indigenous knowledge systems
            </p>
          </div>

          <div className="space-y-8">
            <div className="bg-card/30 backdrop-blur-sm rounded-2xl p-8 border border-border/50 shadow-card animate-fade-in-up">
              <p className="text-muted-foreground leading-relaxed mb-6">
                AIIKS recognizes that gender equality is fundamental to the effective preservation, 
                development, and promotion of African Indigenous Knowledge Systems. Women and men 
                often hold different but complementary knowledge that must be equally valued and documented.
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              <div className="bg-card/30 backdrop-blur-sm rounded-2xl p-6 border border-border/50 shadow-card card-hover animate-fade-in-up">
                <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center mb-4">
                  <Equal className="w-6 h-6 text-primary" />
                </div>
                <h3 className="text-xl font-semibold text-primary mb-3">Equal Participation</h3>
                <p className="text-muted-foreground leading-relaxed">
                  Ensuring equal representation of women and men in research activities, 
                  leadership positions, and decision-making processes.
                </p>
              </div>

              <div className="bg-card/30 backdrop-blur-sm rounded-2xl p-6 border border-border/50 shadow-card card-hover animate-fade-in-up">
                <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center mb-4">
                  <Users className="w-6 h-6 text-primary" />
                </div>
                <h3 className="text-xl font-semibold text-primary mb-3">Knowledge Recognition</h3>
                <p className="text-muted-foreground leading-relaxed">
                  Recognizing and documenting the unique contributions of women's knowledge 
                  in areas such as traditional medicine, agriculture, and community governance.
                </p>
              </div>

              <div className="bg-card/30 backdrop-blur-sm rounded-2xl p-6 border border-border/50 shadow-card card-hover animate-fade-in-up">
                <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center mb-4">
                  <Target className="w-6 h-6 text-primary" />
                </div>
                <h3 className="text-xl font-semibold text-primary mb-3">Targeted Programs</h3>
                <p className="text-muted-foreground leading-relaxed">
                  Developing specific programs that address gender-based barriers 
                  to participation in indigenous knowledge preservation and promotion.
                </p>
              </div>

              <div className="bg-card/30 backdrop-blur-sm rounded-2xl p-6 border border-border/50 shadow-card card-hover animate-fade-in-up">
                <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center mb-4">
                  <TrendingUp className="w-6 h-6 text-primary" />
                </div>
                <h3 className="text-xl font-semibold text-primary mb-3">Capacity Building</h3>
                <p className="text-muted-foreground leading-relaxed">
                  Providing training and capacity building opportunities that empower 
                  both women and men to contribute to indigenous knowledge systems.
                </p>
              </div>
            </div>

            <div className="bg-card/30 backdrop-blur-sm rounded-2xl p-8 border border-border/50 shadow-card animate-fade-in-up">
              <h2 className="text-2xl font-semibold text-primary mb-4">Implementation Strategy</h2>
              <p className="text-muted-foreground leading-relaxed">
                Our gender mainstreaming approach is integrated into all AIIKS activities, 
                from research design to community engagement. We actively work to break down 
                gender barriers and ensure that indigenous knowledge systems benefit from 
                the full spectrum of human wisdom and experience.
              </p>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default Gender;