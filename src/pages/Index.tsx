import Layout from '@/components/layout/Layout';
import HeroSection from '@/components/home/HeroSection';
import AboutSection from '@/components/home/AboutSection';
import ServicesSection from '@/components/home/ServicesSection';
import ObjectivesSection from '@/components/home/ObjectivesSection';
import PillarsSection from '@/components/home/PillarsSection';
import ImpactSection from '@/components/home/ImpactSection';
import WaveSeparator from '@/components/ui/WaveSeparator';
import CurvedSeparator from '@/components/ui/CurvedSeparator';

const Index = () => {
  return (
    <Layout>
      <HeroSection />
      <CurvedSeparator className="relative z-10" height={150} />
      <AboutSection />
      <WaveSeparator />
      <ObjectivesSection />
      <CurvedSeparator height={100} />
      <PillarsSection />
      <WaveSeparator />
      <ImpactSection />
      <CurvedSeparator height={120} />
      <ServicesSection />
    </Layout>
  );
};

export default Index;
