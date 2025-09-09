import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Index from "./pages/Index";
import NotFound from "./pages/NotFound";

// About Pages
import Background from "./pages/about/Background";
import Rationale from "./pages/about/Rationale";
import VisionMission from "./pages/about/VisionMission";
import Governance from "./pages/about/Governance";
import Sustainability from "./pages/about/Sustainability";
import Gender from "./pages/about/Gender";
import Transformation from "./pages/about/Transformation";
import FocusAreas from "./pages/about/FocusAreas";
import Initiatives from "./pages/about/Initiatives";
import References from "./pages/about/References";

// Services Pages
import Coverage from "./pages/services/Coverage";
import Organogram from "./pages/services/Organogram";
import GovernanceService from "./pages/services/GovernanceService";

// Other Pages
import UNESCO from "./pages/UNESCO";
import Contact from "./pages/Contact";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Index />} />
          
          {/* About Us Routes */}
          <Route path="/about/background" element={<Background />} />
          <Route path="/about/rationale" element={<Rationale />} />
          <Route path="/about/vision-mission" element={<VisionMission />} />
          <Route path="/about/governance" element={<Governance />} />
          <Route path="/about/sustainability" element={<Sustainability />} />
          <Route path="/about/gender" element={<Gender />} />
          <Route path="/about/transformation" element={<Transformation />} />
          <Route path="/about/focus-areas" element={<FocusAreas />} />
          <Route path="/about/initiatives" element={<Initiatives />} />
          <Route path="/about/references" element={<References />} />
          
          {/* Services Routes */}
          <Route path="/services/coverage" element={<Coverage />} />
          <Route path="/services/governance" element={<GovernanceService />} />
          <Route path="/services/organogram" element={<Organogram />} />
          
          {/* Other Routes */}
          <Route path="/unesco" element={<UNESCO />} />
          <Route path="/contact" element={<Contact />} />
          
          {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
