import React, { useState } from 'react';
import { ArrowRight, Megaphone, Camera, BarChart, Palette, Check, Mail, Phone, MapPin, Instagram, Sparkles } from 'lucide-react';
import { Button } from '../components/ui/Button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/Card';
import { Input } from '../components/ui/Input';
import { Textarea } from '../components/ui/Textarea';
import { Badge } from '../components/ui/Badge';
import { useToast } from '../hooks/use-toast';
import { packs, servicesHighlights, contactInfo, logoUrl, heroImage, realisations } from '../mock';
import Gallery from '../components/Gallery';
import Lightbox from '../components/Lightbox';

const Home = () => {
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: '',
    selectedPack: ''
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    toast({
      title: "Message envoyé !",
      description: "Nous vous contacterons très bientôt.",
    });
    setFormData({ name: '', email: '', phone: '', message: '', selectedPack: '' });
  };

  const iconComponents = {
    Megaphone: Megaphone,
    Camera: Camera,
    BarChart: BarChart,
    Palette: Palette
  };

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    element?.scrollIntoView({ behavior: 'smooth' });
  };

  const [lightboxOpen, setLightboxOpen] = React.useState(false);
  const [lightboxIndex, setLightboxIndex] = React.useState(0);

  const openLightbox = (idx) => {
    setLightboxIndex(idx);
    setLightboxOpen(true);
  };

  const closeLightbox = () => setLightboxOpen(false);

  const prevLightbox = () => setLightboxIndex(i => (i - 1 + realisations.length) % realisations.length);
  const nextLightbox = () => setLightboxIndex(i => (i + 1) % realisations.length);

  React.useEffect(() => {
    const handleKeyPress = (e) => {
      if (!lightboxOpen) return;
      
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowLeft') prevLightbox();
      if (e.key === 'ArrowRight') nextLightbox();
    };

    window.addEventListener('keydown', handleKeyPress);
    return () => window.removeEventListener('keydown', handleKeyPress);
  }, [lightboxOpen]);

  return (
    <div className="min-h-screen bg-white site-fade">
      {/* Header */}
      <header className="fixed top-0 w-full bg-white/95 backdrop-blur-md z-50 border-b border-gray-200 shadow-sm">
        <nav className="container mx-auto px-6 py-4">
          <div className="flex justify-between items-center">
            <div className="flex items-center space-x-3">
              <img src={logoUrl} alt="Weezoo Prod" className="h-14 w-14 object-contain" />
              <div>
                <h1 className="text-xl font-bold text-black">Weezoo Prod</h1>
                <p className="text-xs text-red-600 font-semibold">Marketing 360°</p>
              </div>
            </div>
            <div className="hidden md:flex space-x-8">
              <button onClick={() => scrollToSection('accueil')} className="text-gray-700 hover:text-red-600 transition-colors font-medium">Accueil</button>
              <button onClick={() => scrollToSection('services')} className="text-gray-700 hover:text-red-600 transition-colors font-medium">Services</button>
              <button onClick={() => scrollToSection('realisations')} className="text-gray-700 hover:text-red-600 transition-colors font-medium">Réalisations</button>
              <button onClick={() => scrollToSection('packs')} className="text-gray-700 hover:text-red-600 transition-colors font-medium">Nos Packs</button>
              <button onClick={() => scrollToSection('contact')} className="text-gray-700 hover:text-red-600 transition-colors font-medium">Contact</button>
            </div>
            <Button onClick={() => scrollToSection('contact')} className="hidden md:flex nav-cta">Nous contacter</Button>
          </div>
        </nav>
      </header>

      {/* Hero Section */}
      <section id="accueil" className="pt-32 pb-20 px-6 relative overflow-hidden">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-linear-to-br from-black/80 via-red-900/50 to-black/80 z-10"></div>
          <img src={heroImage} alt="Hero" className="w-full h-full object-cover" />
        </div>
        <div className="container mx-auto relative z-20">
          <div className="max-w-4xl mx-auto text-center text-white">
            <Badge className="mb-6 bg-red-600 text-white border-0">
              <Sparkles className="w-4 h-4 mr-2" />
              Marketing 360°
            </Badge>
            <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
              Transformez Votre <span className="text-red-500">Marque</span> Avec Weezoo Prod
            </h1>
            <p className="text-xl md:text-2xl mb-8 text-gray-200 leading-relaxed">
              L'agence marketing qui propulse votre entreprise vers le succès digital. Créativité, stratégie et performance.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" onClick={() => scrollToSection('packs')} className="bg-red-600 hover:bg-red-700 text-white px-8 py-6 text-lg">
                Découvrir nos packs <ArrowRight className="ml-2" />
              </Button>
              <Button size="lg" variant="outline" onClick={() => scrollToSection('contact')} className="border-2 border-white text-white hover:bg-white hover:text-black px-8 py-6 text-lg">
                Demander un devis
              </Button>
            </div>
          </div>
        </div>
      </section>

  <section id="services" className="py-20 px-6 bg-gray-50">
        <div className="container mx-auto">
          <div className="text-center mb-16">
            <Badge className="mb-4 bg-red-100 text-red-600 border-0">Notre Expertise</Badge>
            <h2 className="text-4xl md:text-5xl font-bold mb-4 text-black">Des Solutions Complètes</h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">Pour tous vos besoins en marketing digital</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {servicesHighlights.map((service, index) => {
              const IconComponent = iconComponents[service.icon] || Megaphone;
              return (
                <Card key={index} className="group border-2 border-gray-200 hover:border-red-600 transition-all duration-300 hover:shadow-xl overflow-hidden">
                  <div className="relative h-48 overflow-hidden">
                    <img src={service.image} alt={service.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300" />
                    <div className="absolute inset-0 bg-linear-to-t from-black/70 to-transparent"></div>
                    <div className="absolute bottom-4 left-4">
                      <div className="w-12 h-12 rounded-lg bg-red-600 flex items-center justify-center">
                        <IconComponent className="w-6 h-6 text-white" />
                      </div>
                    </div>
                  </div>
                  <CardHeader>
                    <CardTitle className="text-xl">{service.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <CardDescription className="text-base text-gray-600">{service.description}</CardDescription>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Réalisations Section */}
      <section id="realisations" className="py-20 px-6 bg-white">
        <div className="container mx-auto">
          <div className="text-center mb-12">
            <Badge className="mb-4 bg-black text-white border-0">Nos Réalisations</Badge>
            <h2 className="text-4xl md:text-5xl font-bold mb-4 text-black">Projets récents</h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">Découvrez quelques-unes de nos réalisations (cliquez pour agrandir).</p>
          </div>
          <div className="mb-8">
            <Gallery items={realisations} onOpen={openLightbox} />
          </div>
        </div>
      </section>

      {lightboxOpen && (
        <Lightbox items={realisations} index={lightboxIndex} onClose={closeLightbox} onPrev={prevLightbox} onNext={nextLightbox} />
      )}

      <section id="packs" className="py-20 px-6 bg-white">
        <div className="container mx-auto">
          <div className="text-center mb-16">
            <Badge className="mb-4 bg-black text-white border-0">Nos Offres</Badge>
            <h2 className="text-4xl md:text-5xl font-bold mb-4 text-black">Nos Packs</h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">Choisissez la formule qui correspond à vos ambitions</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {packs.map((pack) => (
              <Card 
                key={pack.id} 
                className={`relative overflow-hidden transition-all duration-300 hover:scale-105 border-2 ${pack.popular ? 'border-red-600 shadow-2xl' : 'border-gray-300 hover:border-red-600'} bg-white`}
              >
                {pack.popular && (
                  <div className="absolute top-0 right-0 left-0">
                    <div className="bg-red-600 text-white text-center py-2 text-sm font-bold">
                      ⭐ POPULAIRE ⭐
                    </div>
                  </div>
                )}
                <CardHeader className={pack.popular ? 'mt-10' : ''}>
                  <CardTitle className="text-3xl font-bold text-black">{pack.name}</CardTitle>
                  <CardDescription className="text-lg font-semibold text-gray-700">{pack.duration}</CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="space-y-4">
                    {pack.features.map((feature, idx) => (
                      <div key={idx} className="flex items-start space-x-2">
                        <Check className="w-5 h-5 text-red-600 mt-1 shrink-0" />
                        <span className="text-sm text-gray-700">{feature}</span>
                      </div>
                    ))}
                  </div>
                  <div className="pt-6 border-t border-gray-200">
                    <p className="text-3xl font-bold text-black mb-4">{pack.price}</p>
                    <Button 
                      className={`w-full ${pack.popular ? 'bg-red-600 hover:bg-red-700' : 'bg-black hover:bg-gray-800'} text-white`}
                      onClick={() => {
                        setFormData(prev => ({ ...prev, selectedPack: pack.name }));
                        scrollToSection('contact');
                      }}
                    >
                      Choisir ce pack
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section id="contact" className="py-20 px-6 bg-gray-50">
        <div className="container mx-auto">
          <div className="max-w-5xl mx-auto">
            <div className="text-center mb-16">
              <Badge className="mb-4 bg-red-600 text-white border-0">Parlons de votre projet</Badge>
              <h2 className="text-4xl md:text-5xl font-bold mb-4 text-black">Contactez-nous</h2>
              <p className="text-xl text-gray-600">Prêt à développer votre marque ? Discutons ensemble</p>
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
              <div>
                <Card className="border-2 border-gray-200">
                  <CardHeader>
                    <CardTitle className="text-2xl">Envoyez-nous un message</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <form onSubmit={handleSubmit} className="space-y-4">
                      <div>
                        <Input 
                          type="text" 
                          name="name" 
                          placeholder="Votre nom" 
                          value={formData.name}
                          onChange={handleInputChange}
                          required
                          className="border-2 focus:border-red-600"
                        />
                      </div>
                      <div>
                        <Input 
                          type="email" 
                          name="email" 
                          placeholder="Votre email" 
                          value={formData.email}
                          onChange={handleInputChange}
                          required
                          className="border-2 focus:border-red-600"
                        />
                      </div>
                      <div>
                        <Input 
                          type="tel" 
                          name="phone" 
                          placeholder="Votre téléphone" 
                          value={formData.phone}
                          onChange={handleInputChange}
                          className="border-2 focus:border-red-600"
                        />
                      </div>
                      <div>
                        <select
                          name="selectedPack"
                          value={formData.selectedPack}
                          onChange={handleInputChange}
                          className="w-full px-3 py-2 border-2 rounded-md bg-white focus:border-red-600 focus:outline-none"
                        >
                          <option value="">Sélectionnez un pack (optionnel)</option>
                          {packs.map(pack => (
                            <option key={pack.id} value={pack.name}>{pack.name}</option>
                          ))}
                        </select>
                      </div>
                      <div>
                        <Textarea 
                          name="message" 
                          placeholder="Votre message" 
                          value={formData.message}
                          onChange={handleInputChange}
                          rows={5}
                          required
                          className="border-2 focus:border-red-600"
                        />
                      </div>
                      <Button type="submit" className="w-full bg-red-600 hover:bg-red-700 text-white">Envoyer le message</Button>
                    </form>
                  </CardContent>
                </Card>
              </div>
              <div className="space-y-8">
                <Card className="border-2 border-gray-200">
                  <CardHeader>
                    <CardTitle className="text-2xl">Informations de contact</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    <div className="flex items-center space-x-4">
                      <div className="w-12 h-12 rounded-full bg-red-100 flex items-center justify-center">
                        <Mail className="w-6 h-6 text-red-600" />
                      </div>
                      <div>
                        <p className="font-semibold text-black">Email</p>
                        <p className="text-gray-700">{contactInfo.email}</p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-4">
                      <div className="w-12 h-12 rounded-full bg-red-100 flex items-center justify-center">
                        <Phone className="w-6 h-6 text-red-600" />
                      </div>
                      <div>
                        <p className="font-semibold text-black">Téléphone</p>
                        <p className="text-gray-700">{contactInfo.phone}</p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-4">
                      <div className="w-12 h-12 rounded-full bg-red-100 flex items-center justify-center">
                        <MapPin className="w-6 h-6 text-red-600" />
                      </div>
                      <div>
                        <p className="font-semibold text-black">Adresse</p>
                        <p className="text-gray-700">{contactInfo.address}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
                <Card className="border-2 border-gray-200">
                  <CardHeader>
                    <CardTitle className="text-2xl">Suivez-nous</CardTitle>
                  </CardHeader>
                  <CardContent>
                        <div className="flex space-x-4">
                          <a href={contactInfo.socialMedia.instagram} target="_blank" rel="noopener noreferrer" className="w-12 h-12 rounded-full bg-red-600 flex items-center justify-center hover:bg-red-700 transition-colors" aria-label="Instagram">
                            <Instagram className="w-6 h-6 text-white" />
                          </a>
                          <a href={contactInfo.socialMedia.tiktok} target="_blank" rel="noopener noreferrer" className="w-12 h-12 rounded-full bg-black flex items-center justify-center hover:opacity-90 transition-colors" aria-label="TikTok">
                            <svg width="20" height="20" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" aria-hidden>
                              <rect width="24" height="24" rx="12" fill="black" />
                              <text x="12" y="16" textAnchor="middle" fontFamily="Arial, Helvetica, sans-serif" fontSize="12" fill="white">t</text>
                            </svg>
                          </a>
                        </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </div>
      </section>

      <footer className="bg-black text-white py-12 px-6">
        <div className="container mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
            <div>
              <div className="flex items-center space-x-3 mb-4">
                <img src={logoUrl} alt="Weezoo Prod" className="h-12 w-12 object-contain" />
                <div>
                  <h3 className="text-xl font-bold">Weezoo Prod</h3>
                  <p className="text-sm text-red-500">Marketing 360°</p>
                </div>
              </div>
              <p className="text-gray-400">Votre partenaire pour une présence digitale performante</p>
            </div>
            <div>
              <h4 className="font-semibold mb-4 text-lg text-red-500">Navigation</h4>
              <ul className="space-y-2">
                <li><button onClick={() => scrollToSection('accueil')} className="text-gray-400 hover:text-white transition-colors">Accueil</button></li>
                <li><button onClick={() => scrollToSection('services')} className="text-gray-400 hover:text-white transition-colors">Services</button></li>
                <li><button onClick={() => scrollToSection('packs')} className="text-gray-400 hover:text-white transition-colors">Nos Packs</button></li>
                <li><button onClick={() => scrollToSection('contact')} className="text-gray-400 hover:text-white transition-colors">Contact</button></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4 text-lg text-red-500">Contact</h4>
              <ul className="space-y-2 text-gray-400">
                <li>{contactInfo.email}</li>
                <li>{contactInfo.phone}</li>
                <li>{contactInfo.address}</li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-800 pt-8 text-center text-gray-400">
            <p>&copy; 2025 Weezoo Prod. Tous droits réservés.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Home;
