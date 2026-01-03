'use client';

import { Separator } from '@/components/ui/separator';
import { Button } from '@/components/ui/button';
import { Mail, Phone, MapPin, Facebook, Twitter, Linkedin, Instagram } from 'lucide-react';
import { useSmartNavigation } from '@/hooks/useSmartNavigation';

const DEFAULT_FOOTER = {
  companyName: 'Your Brand',
  tagline: 'Focused solutions for your needs with clarity and purpose',
  contactInfo: {
    email: 'hello@yourbrand.com',
    phone: '+1 (555) 123-4567',
    address: '123 Business Street, Suite 100, City, State 12345',
  },
  quickLinks: [
    { title: 'About', href: '/about' },
    { title: 'Services', href: '/services' },
    { title: 'Contact', href: '/contact' },
  ],
  legalLinks: [
    { title: 'Privacy Policy', href: '/privacy' },
    { title: 'Terms of Service', href: '/terms' },
  ],
  socialLinks: [
    { platform: 'Facebook', href: 'https://facebook.com' },
    { platform: 'Twitter', href: 'https://twitter.com' },
    { platform: 'LinkedIn', href: 'https://linkedin.com' },
    { platform: 'Instagram', href: 'https://instagram.com' },
  ],
  copyright: '© 2024 Your Brand. All rights reserved.',
} as const;

type FooterProps = Partial<typeof DEFAULT_FOOTER>;

export default function Footer(props: FooterProps) {
  const config = { ...DEFAULT_FOOTER, ...props };
  const navigate = useSmartNavigation();

  const handleLinkClick = (href: string) => {
    navigate(href);
  };

  return (
    <footer id="footer" className="bg-muted text-muted-foreground">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main Footer Content */}
        <div className="py-12 lg:py-16">
          <div className="grid gap-8 lg:grid-cols-4 md:grid-cols-2">
            {/* Company Info */}
            <div className="lg:col-span-2">
              <h3 className="text-xl font-semibold text-foreground mb-4">
                <span data-editable="companyName">{config.companyName}</span>
              </h3>
              <p className="text-sm mb-6 max-w-md">
                <span data-editable="tagline">{config.tagline}</span>
              </p>

              {/* Contact Information */}
              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <Mail className="h-4 w-4 text-primary" />
                  <span className="text-sm" data-editable="contactInfo.email">
                    {config.contactInfo.email}
                  </span>
                </div>
                <div className="flex items-center gap-3">
                  <Phone className="h-4 w-4 text-primary" />
                  <span className="text-sm" data-editable="contactInfo.phone">
                    {config.contactInfo.phone}
                  </span>
                </div>
                <div className="flex items-start gap-3">
                  <MapPin className="h-4 w-4 text-primary mt-0.5" />
                  <span className="text-sm" data-editable="contactInfo.address">
                    {config.contactInfo.address}
                  </span>
                </div>
              </div>
            </div>

            {/* Quick Links */}
            <div>
              <h4 className="font-semibold text-foreground mb-4">Quick Links</h4>
              <nav className="space-y-2">
                {config.quickLinks.map((link, idx) => (
                  <Button
                    key={idx}
                    variant="ghost"
                    className="h-auto p-0 text-sm text-muted-foreground hover:text-foreground justify-start"
                    onClick={() => handleLinkClick(link.href)}
                    data-editable-href={`quickLinks[${idx}].href`}
                    data-href={link.href}
                  >
                    <span data-editable={`quickLinks[${idx}].title`}>{link.title}</span>
                  </Button>
                ))}
              </nav>
            </div>

            {/* Social Links */}
            <div>
              <h4 className="font-semibold text-foreground mb-4">Follow Us</h4>
              <div className="flex gap-3">
                {config.socialLinks.map((social, idx) => (
                  <Button
                    key={idx}
                    variant="ghost"
                    size="sm"
                    className="h-9 w-9 p-0 text-muted-foreground hover:text-foreground hover:bg-accent"
                    onClick={() => handleLinkClick(social.href)}
                    data-editable-href={`socialLinks[${idx}].href`}
                    data-href={social.href}
                    aria-label={`Follow us on ${social.platform}`}
                  >
                    {idx === 0 && <Facebook className="h-4 w-4" />}
                    {idx === 1 && <Twitter className="h-4 w-4" />}
                    {idx === 2 && <Linkedin className="h-4 w-4" />}
                    {idx === 3 && <Instagram className="h-4 w-4" />}
                  </Button>
                ))}
              </div>
            </div>
          </div>
        </div>

        <Separator className="bg-border" />

        {/* Bottom Footer */}
        <div className="py-6">
          <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
            <p className="text-sm">
              <span data-editable="copyright">{config.copyright}</span>
            </p>

            <div className="flex gap-6">
              {config.legalLinks.map((link, idx) => (
                <Button
                  key={idx}
                  variant="ghost"
                  className="h-auto p-0 text-sm text-muted-foreground hover:text-foreground"
                  onClick={() => handleLinkClick(link.href)}
                  data-editable-href={`legalLinks[${idx}].href`}
                  data-href={link.href}
                >
                  <span data-editable={`legalLinks[${idx}].title`}>{link.title}</span>
                </Button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
