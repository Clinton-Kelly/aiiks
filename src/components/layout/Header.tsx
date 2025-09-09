import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ChevronDown, Menu, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';

const Header = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const aboutUsItems = [
    { label: 'Background', href: '/about/background' },
    { label: 'Rationale Of The AIIKS', href: '/about/rationale' },
    { label: 'Vision, Mission & Objectives', href: '/about/vision-mission' },
    { label: 'Governance Structure', href: '/about/governance' },
    { label: 'Sustainability', href: '/about/sustainability' },
    { label: 'Gender Mainstreaming', href: '/about/gender' },
    { label: 'Transformation', href: '/about/transformation' },
    { label: 'Multi- and Transdisciplinary Focus Areas', href: '/about/focus-areas' },
    { label: 'Strategic Signature Initiatives', href: '/about/initiatives' },
    { label: 'References', href: '/about/references' },
  ];

  const servicesItems = [
    { label: 'Geographical Coverage', href: '/services/coverage' },
    { label: 'Governance Of The Institution', href: '/services/governance' },
    { label: 'AIIKS Organogram', href: '/services/organogram' },
  ];

  return (
    <header className="fixed top-0 left-0 right-0 z-50 backdrop-blur-md bg-background/80 border-b border-border/50">
      <div className="container mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-3 group">
            <div className="w-12 h-12 rounded-full bg-gradient-accent flex items-center justify-center group-hover:animate-glow-pulse transition-all duration-300">
              <span className="text-accent-foreground font-bold text-xl">A</span>
            </div>
            <div className="hidden md:block">
              <h1 className="text-xl font-bold gradient-text">AIIKS</h1>
              <p className="text-xs text-muted-foreground">African Indigenous Knowledge Systems</p>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-8">
            <Link to="/" className="nav-item font-medium">
              Home
            </Link>
            
            {/* About Us Dropdown */}
            <DropdownMenu>
              <DropdownMenuTrigger className="nav-item font-medium flex items-center space-x-1 group">
                <span>About Us</span>
                <ChevronDown className="w-4 h-4 transition-transform group-data-[state=open]:rotate-180" />
              </DropdownMenuTrigger>
              <DropdownMenuContent className="w-80 bg-popover/95 backdrop-blur-md border-border/50 shadow-glow">
                {aboutUsItems.map((item) => (
                  <DropdownMenuItem key={item.href} asChild>
                    <Link 
                      to={item.href}
                      className="w-full px-4 py-3 hover:bg-primary/10 transition-colors cursor-pointer text-sm"
                    >
                      {item.label}
                    </Link>
                  </DropdownMenuItem>
                ))}
              </DropdownMenuContent>
            </DropdownMenu>

            {/* Services Dropdown */}
            <DropdownMenu>
              <DropdownMenuTrigger className="nav-item font-medium flex items-center space-x-1 group">
                <span>Services</span>
                <ChevronDown className="w-4 h-4 transition-transform group-data-[state=open]:rotate-180" />
              </DropdownMenuTrigger>
              <DropdownMenuContent className="w-64 bg-popover/95 backdrop-blur-md border-border/50 shadow-glow">
                {servicesItems.map((item) => (
                  <DropdownMenuItem key={item.href} asChild>
                    <Link 
                      to={item.href}
                      className="w-full px-4 py-3 hover:bg-primary/10 transition-colors cursor-pointer text-sm"
                    >
                      {item.label}
                    </Link>
                  </DropdownMenuItem>
                ))}
              </DropdownMenuContent>
            </DropdownMenu>

            <Link to="/unesco" className="nav-item font-medium">
              UNESCO
            </Link>
            
            <Link to="/contact" className="nav-item font-medium">
              Contact Us
            </Link>
          </nav>

          {/* CTA Button */}
          <div className="hidden lg:block">
            <Button className="btn-professional bg-gradient-accent text-accent-foreground font-semibold px-6">
              Get Started
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="lg:hidden p-2 hover:bg-muted rounded-lg transition-colors"
          >
            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="lg:hidden mt-4 py-4 border-t border-border/50 animate-fade-in">
            <nav className="flex flex-col space-y-4">
              <Link 
                to="/" 
                className="py-2 hover:text-primary transition-colors"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                Home
              </Link>
              <div className="py-2">
                <span className="font-medium mb-2 block">About Us</span>
                <div className="pl-4 space-y-2">
                  {aboutUsItems.map((item) => (
                    <Link
                      key={item.href}
                      to={item.href}
                      className="block py-1 text-sm text-muted-foreground hover:text-primary transition-colors"
                      onClick={() => setIsMobileMenuOpen(false)}
                    >
                      {item.label}
                    </Link>
                  ))}
                </div>
              </div>
              <div className="py-2">
                <span className="font-medium mb-2 block">Services</span>
                <div className="pl-4 space-y-2">
                  {servicesItems.map((item) => (
                    <Link
                      key={item.href}
                      to={item.href}
                      className="block py-1 text-sm text-muted-foreground hover:text-primary transition-colors"
                      onClick={() => setIsMobileMenuOpen(false)}
                    >
                      {item.label}
                    </Link>
                  ))}
                </div>
              </div>
              <Link 
                to="/unesco" 
                className="py-2 hover:text-primary transition-colors"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                UNESCO
              </Link>
              <Link 
                to="/contact" 
                className="py-2 hover:text-primary transition-colors"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                Contact Us
              </Link>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;