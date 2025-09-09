import Layout from '@/components/layout/Layout';
import traditionalMedicine from '@/assets/traditional-medicine.jpg';

const Background = () => {
  return (
    <Layout>
      <div className="container mx-auto px-6 py-12">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12 animate-fade-in">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">
              <span className="gradient-text">Background</span>
            </h1>
            <p className="text-xl text-muted-foreground">
              Understanding the foundation of AIIKS
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
            <div className="bg-card/50 backdrop-blur-sm rounded-2xl p-8 border border-border/50 shadow-card animate-fade-in-up">
                <div className="prose prose-lg max-w-none prose-invert">
                  <p className="text-muted-foreground leading-relaxed mb-6">
                    The African Institute for Indigenous Knowledge Systems (AIIKS) was established to address the critical need 
                    for preserving, developing, and promoting African Indigenous Knowledge Systems in the contemporary world.
                  </p>

                  <h2 className="text-2xl font-semibold text-primary mb-4">Historical Context</h2>
                  <p className="text-muted-foreground leading-relaxed mb-6">
                    For centuries, African communities have developed sophisticated knowledge systems that encompass 
                    medicine, agriculture, environmental management, governance, education, and spiritual practices. 
                    These knowledge systems have been passed down through generations and have proven their effectiveness 
                    in various contexts.
                  </p>

                  <h2 className="text-2xl font-semibold text-primary mb-4">The Need for AIIKS</h2>
                  <p className="text-muted-foreground leading-relaxed mb-6">
                    In the face of globalization and modernization, many indigenous knowledge systems are at risk of 
                    being lost. There is an urgent need to:
                  </p>
                  
                  <ul className="list-disc pl-6 text-muted-foreground space-y-2 mb-6">
                    <li>Document and preserve indigenous knowledge before it is lost</li>
                    <li>Validate traditional knowledge through scientific research</li>
                    <li>Integrate indigenous knowledge with modern education systems</li>
                    <li>Promote the commercial and social value of indigenous knowledge</li>
                    <li>Protect indigenous intellectual property rights</li>
                  </ul>

                  <h2 className="text-2xl font-semibold text-primary mb-4">Establishment</h2>
                  <p className="text-muted-foreground leading-relaxed">
                    AIIKS was founded as a response to this critical need, bringing together scholars, researchers, 
                    and practitioners from across Africa and beyond to work collaboratively in preserving and 
                    promoting African Indigenous Knowledge Systems for future generations.
                  </p>
                </div>
            </div>
            
            <div className="animate-slide-in-right">
              <div className="sticky top-24">
                <img 
                  src={traditionalMedicine} 
                  alt="Traditional African medicine and indigenous knowledge systems"
                  className="rounded-2xl shadow-card w-full h-[500px] object-cover"
                />
                <div className="mt-6 bg-card/50 backdrop-blur-sm rounded-xl p-6 border border-border/50">
                  <h3 className="text-lg font-semibold text-primary mb-3">
                    Traditional Medicine Heritage
                  </h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    Indigenous knowledge systems encompass centuries of accumulated wisdom in medicine, 
                    agriculture, and environmental stewardship that continue to benefit communities today.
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

export default Background;