import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Building2, Compass, Lightbulb, Users, Mail, Phone, MapPin } from "lucide-react"
import { ModeToggle } from "@/components/ModeToggle";

export default function LevincePage() {
  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="fixed top-0 w-full bg-primary/95 backdrop-blur-sm z-50 border-b border-border">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="text-2xl font-bold text-primary-foreground">Levince Architect</div>
          <nav className="hidden md:flex space-x-8">
            <a href="#services" className="text-primary-foreground hover:text-accent transition-colors">
              Services
            </a>
            <a href="#portfolio" className="text-primary-foreground hover:text-accent transition-colors">
              Portfolio
            </a>
            <a href="#about" className="text-primary-foreground hover:text-accent transition-colors">
              About
            </a>
            <a href="#contact" className="text-primary-foreground hover:text-accent transition-colors">
              Contact
            </a>
            <ModeToggle />
          </nav>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center bg-gradient-to-br from-muted/20 to-accent/10">
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-20"
          style={{
            backgroundImage: `url('/modern-glass-building.png')`,
          }}
        />
        <div className="relative z-10 text-center max-w-4xl mx-auto px-4">
          <h1 className="text-5xl md:text-7xl font-bold text-foreground mb-6">
            Designing Tomorrow's
            <span className="text-accent block">Architecture</span>
          </h1>
          <p className="text-xl md:text-2xl text-muted mb-8 max-w-2xl mx-auto">
            Creating innovative, sustainable, and inspiring architectural solutions that transform spaces and elevate
            experiences.
          </p>
          <Button size="lg" className="bg-accent hover:bg-accent/90 text-accent-foreground px-8 py-3 text-lg">
            Explore Our Work
          </Button>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-foreground mb-4">Our Services</h2>
            <p className="text-xl text-muted max-w-2xl mx-auto">
              Comprehensive architectural solutions tailored to your vision and needs
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <Card className="text-center hover:shadow-lg transition-shadow">
              <CardHeader>
                <Building2 className="w-12 h-12 text-accent mx-auto mb-4" />
                <CardTitle>Residential Design</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription>Custom homes and residential complexes designed for modern living</CardDescription>
              </CardContent>
            </Card>
            <Card className="text-center hover:shadow-lg transition-shadow">
              <CardHeader>
                <Compass className="w-12 h-12 text-accent mx-auto mb-4" />
                <CardTitle>Commercial Projects</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription>Office buildings, retail spaces, and mixed-use developments</CardDescription>
              </CardContent>
            </Card>
            <Card className="text-center hover:shadow-lg transition-shadow">
              <CardHeader>
                <Lightbulb className="w-12 h-12 text-accent mx-auto mb-4" />
                <CardTitle>Interior Design</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription>Complete interior solutions that complement architectural vision</CardDescription>
              </CardContent>
            </Card>
            <Card className="text-center hover:shadow-lg transition-shadow">
              <CardHeader>
                <Users className="w-12 h-12 text-accent mx-auto mb-4" />
                <CardTitle>Consultation</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription>Expert architectural consulting and project management services</CardDescription>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Portfolio Section */}
      <section id="portfolio" className="py-20 bg-card">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-foreground mb-4">Featured Projects</h2>
            <p className="text-xl text-muted max-w-2xl mx-auto">
              A showcase of our most innovative and inspiring architectural works
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <Card className="overflow-hidden hover:shadow-xl transition-shadow group">
              <div className="relative h-64 overflow-hidden">
                <img
                  src="/modern-minimalist-house.png"
                  alt="Modern Residence"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              <CardHeader>
                <CardTitle>Modern Residence</CardTitle>
                <CardDescription>A contemporary family home featuring sustainable design elements</CardDescription>
              </CardHeader>
            </Card>
            <Card className="overflow-hidden hover:shadow-xl transition-shadow group">
              <div className="relative h-64 overflow-hidden">
                <img
                  src="/modern-glass-office.png"
                  alt="Corporate Headquarters"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              <CardHeader>
                <CardTitle>Corporate Headquarters</CardTitle>
                <CardDescription>A 20-story office complex with innovative workspace design</CardDescription>
              </CardHeader>
            </Card>
            <Card className="overflow-hidden hover:shadow-xl transition-shadow group">
              <div className="relative h-64 overflow-hidden">
                <img
                  src="/unique-cultural-center.png"
                  alt="Cultural Center"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              <CardHeader>
                <CardTitle>Cultural Center</CardTitle>
                <CardDescription>A community space that celebrates art and cultural heritage</CardDescription>
              </CardHeader>
            </Card>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-bold text-foreground mb-6">About Levince Architect</h2>
              <p className="text-lg text-muted mb-6">
                With over 15 years of experience in architectural design, Levince Architect has been at the forefront of
                creating innovative, sustainable, and inspiring spaces that enhance the human experience.
              </p>
              <p className="text-lg text-muted mb-6">
                Our team combines creative vision with technical expertise to deliver projects that not only meet
                functional requirements but also push the boundaries of architectural excellence.
              </p>
              <div className="flex items-center space-x-4">
                <div className="text-center">
                  <div className="text-3xl font-bold text-accent">150+</div>
                  <div className="text-sm text-muted">Projects Completed</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-accent">25+</div>
                  <div className="text-sm text-muted">Awards Won</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-accent">15+</div>
                  <div className="text-sm text-muted">Years Experience</div>
                </div>
              </div>
            </div>
            <div className="relative">
              <img
                src="/architect-blueprints.png"
                alt="Architect at work"
                className="w-full h-96 object-cover rounded-lg shadow-lg"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 bg-card">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-foreground mb-4">Get In Touch</h2>
            <p className="text-xl text-muted max-w-2xl mx-auto">
              Ready to bring your architectural vision to life? Let's discuss your project.
            </p>
          </div>
          <div className="grid lg:grid-cols-2 gap-12">
            <div>
              <Card>
                <CardHeader>
                  <CardTitle>Send us a message</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid md:grid-cols-2 gap-4">
                    <Input placeholder="Your Name" />
                    <Input placeholder="Your Email" type="email" />
                  </div>
                  <Input placeholder="Subject" />
                  <Textarea placeholder="Tell us about your project..." rows={6} />
                  <Button className="w-full bg-accent hover:bg-accent/90">Send Message</Button>
                </CardContent>
              </Card>
            </div>
            <div className="space-y-8">
              <div>
                <h3 className="text-2xl font-bold text-foreground mb-6">Contact Information</h3>
                <div className="space-y-4">
                  <div className="flex items-center space-x-3">
                    <Phone className="w-5 h-5 text-accent" />
                    <span className="text-muted">+1 (555) 123-4567</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <Mail className="w-5 h-5 text-accent" />
                    <span className="text-muted">info@levincearchitect.com</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <MapPin className="w-5 h-5 text-accent" />
                    <span className="text-muted">123 Architecture Ave, Design City, DC 12345</span>
                  </div>
                </div>
              </div>
              <div>
                <h4 className="text-lg font-semibold text-foreground mb-4">Office Hours</h4>
                <div className="space-y-2 text-muted">
                  <div>Monday - Friday: 9:00 AM - 6:00 PM</div>
                  <div>Saturday: 10:00 AM - 4:00 PM</div>
                  <div>Sunday: Closed</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-primary text-primary-foreground py-12">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <h3 className="text-xl font-bold mb-4">Levince Architect</h3>
              <p className="text-primary-foreground/80">
                Creating innovative architectural solutions for a better tomorrow.
              </p>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Services</h4>
              <ul className="space-y-2 text-primary-foreground/80">
                <li>Residential Design</li>
                <li>Commercial Projects</li>
                <li>Interior Design</li>
                <li>Consultation</li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Company</h4>
              <ul className="space-y-2 text-primary-foreground/80">
                <li>About Us</li>
                <li>Portfolio</li>
                <li>Careers</li>
                <li>News</li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Legal</h4>
              <ul className="space-y-2 text-primary-foreground/80">
                <li>Privacy Policy</li>
                <li>Terms of Service</li>
                <li>Cookie Policy</li>
              </ul>
            </div>
          </div>
          <div className="border-t border-primary-foreground/20 mt-8 pt-8 text-center text-primary-foreground/80">
            <p>&copy; 2024 Levince Architect. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
