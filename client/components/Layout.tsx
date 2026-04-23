import { Link } from "react-router-dom";
import { Menu, X } from "lucide-react";
import { useState } from "react";

interface LayoutProps {
  children: React.ReactNode;
}

export default function Layout({ children }: LayoutProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <div className="flex flex-col min-h-screen">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-sm border-b border-border/40">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-3">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <Link to="/" className="flex items-center gap-2.5 group">
              <div className="w-8 h-8 bg-gradient-to-br from-primary to-secondary rounded-lg flex items-center justify-center shadow-sm group-hover:shadow-md transition-shadow">
                <span className="text-white font-bold text-sm">E</span>
              </div>
              <span className="font-heading text-lg font-bold text-foreground hidden sm:inline">
                EduGlobal
              </span>
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center gap-10">
              <a href="#about" className="text-sm text-foreground/80 hover:text-primary transition-colors duration-200 font-medium">
                About
              </a>
              <a href="#specializations" className="text-sm text-foreground/80 hover:text-primary transition-colors duration-200 font-medium">
                Programs
              </a>
              <a href="#why-choose" className="text-sm text-foreground/80 hover:text-primary transition-colors duration-200 font-medium">
                Why Us
              </a>
              <a href="#resources" className="text-sm text-foreground/80 hover:text-primary transition-colors duration-200 font-medium">
                Resources
              </a>
              <a href="#contact" className="text-sm text-foreground/80 hover:text-primary transition-colors duration-200 font-medium">
                Contact
              </a>
            </nav>

            {/* CTA Button */}
            <div className="hidden md:flex">
              <a href="#contact" className="px-5 py-2 bg-primary text-primary-foreground rounded-lg font-semibold text-sm hover:bg-primary/90 transition-colors duration-200 shadow-sm hover:shadow-md">
                Book Free Consultation
              </a>
            </div>

            {/* Mobile Menu Button */}
            <button
              className="md:hidden p-2 -mr-2"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? (
                <X className="w-6 h-6 text-foreground" />
              ) : (
                <Menu className="w-6 h-6 text-foreground" />
              )}
            </button>
          </div>

          {/* Mobile Navigation */}
          {mobileMenuOpen && (
            <nav className="md:hidden mt-4 flex flex-col gap-3 pb-4 border-t border-border/40 pt-4">
              <a href="#about" className="text-sm font-medium text-foreground/80 hover:text-primary transition-colors">
                About
              </a>
              <a href="#specializations" className="text-sm font-medium text-foreground/80 hover:text-primary transition-colors">
                Programs
              </a>
              <a href="#why-choose" className="text-sm font-medium text-foreground/80 hover:text-primary transition-colors">
                Why Us
              </a>
              <a href="#resources" className="text-sm font-medium text-foreground/80 hover:text-primary transition-colors">
                Resources
              </a>
              <a href="#contact" className="text-sm font-medium text-foreground/80 hover:text-primary transition-colors">
                Contact
              </a>
              <a href="#contact" className="px-5 py-2 bg-primary text-primary-foreground rounded-lg font-semibold text-sm hover:bg-primary/90 transition-colors inline-block mt-2">
                Book Consultation
              </a>
            </nav>
          )}
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1">
        {children}
      </main>

      {/* Footer */}
      <footer className="bg-foreground text-white mt-24">
        <div className="section-container py-16 md:py-20">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
            {/* Brand */}
            <div>
              <div className="flex items-center gap-2.5 mb-4">
                <div className="w-8 h-8 bg-gradient-to-br from-primary to-secondary rounded-lg flex items-center justify-center">
                  <span className="text-white font-bold text-sm">E</span>
                </div>
                <span className="font-heading text-lg font-bold">EduGlobal</span>
              </div>
              <p className="text-sm text-white/70 leading-relaxed">
                Empowering global minds through expert Cambridge and IELTS tuition.
              </p>
            </div>

            {/* Quick Links */}
            <div>
              <h4 className="font-semibold text-sm mb-5 uppercase tracking-wider text-white/90">Programs</h4>
              <ul className="space-y-3 text-sm">
                <li>
                  <a href="#specializations" className="text-white/70 hover:text-white transition-colors duration-200">
                    Cambridge Pathways
                  </a>
                </li>
                <li>
                  <a href="#specializations" className="text-white/70 hover:text-white transition-colors duration-200">
                    IELTS Success
                  </a>
                </li>
                <li>
                  <a href="#resources" className="text-white/70 hover:text-white transition-colors duration-200">
                    Resources
                  </a>
                </li>
              </ul>
            </div>

            {/* Company */}
            <div>
              <h4 className="font-semibold text-sm mb-5 uppercase tracking-wider text-white/90">Company</h4>
              <ul className="space-y-3 text-sm">
                <li>
                  <a href="#about" className="text-white/70 hover:text-white transition-colors duration-200">
                    About Us
                  </a>
                </li>
                <li>
                  <a href="#why-choose" className="text-white/70 hover:text-white transition-colors duration-200">
                    Why Choose Us
                  </a>
                </li>
                <li>
                  <a href="#contact" className="text-white/70 hover:text-white transition-colors duration-200">
                    Contact
                  </a>
                </li>
              </ul>
            </div>

            {/* Contact */}
            <div>
              <h4 className="font-semibold text-sm mb-5 uppercase tracking-wider text-white/90">Contact</h4>
              <div className="space-y-3 text-sm">
                <div>
                  <p className="text-white/70 text-xs mb-1">Email</p>
                  <a href="mailto:contact@eduglobal.com" className="text-secondary hover:text-secondary/80 transition-colors font-medium">
                    contact@eduglobal.com
                  </a>
                </div>
                <div>
                  <p className="text-white/70 text-xs mb-1">Phone</p>
                  <a href="tel:+1234567890" className="text-secondary hover:text-secondary/80 transition-colors font-medium">
                    +1 (234) 567-8900
                  </a>
                </div>
              </div>
            </div>
          </div>

          <div className="border-t border-white/10 pt-8 md:pt-10">
            <div className="flex flex-col md:flex-row items-center justify-between gap-4">
              <p className="text-xs text-white/60">
                &copy; 2024 EduGlobal. All rights reserved.
              </p>
              <div className="flex gap-6">
                <a href="#" className="text-white/60 hover:text-white transition-colors text-xs font-medium">
                  LinkedIn
                </a>
                <a href="#" className="text-white/60 hover:text-white transition-colors text-xs font-medium">
                  Instagram
                </a>
                <a href="#" className="text-white/60 hover:text-white transition-colors text-xs font-medium">
                  WhatsApp
                </a>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
