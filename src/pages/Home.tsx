import { Link } from "react-router-dom";
import { Button } from "../components/ui/button";
import { Card } from "../components/ui/card";
import { Zap, Users, Award, Star } from "lucide-react";
import { Navbar } from "../components/Navbar";
import { Footer } from "../components/Footer";
import heroImage from "../assets/hero-futsal.jpg";

const Home = () => {
  const highlights = [
    {
      icon: Zap,
      title: "Performance Boost",
      description: "Enhanced grip and traction for explosive movements",
    },
    {
      icon: Users,
      title: "Comfort Fit",
      description: "Ergonomic design for all-day playing comfort",
    },
    {
      icon: Award,
      title: "Lightweight Design",
      description: "Ultra-light materials for maximum agility",
    },
  ];

  const testimonials = [
    {
      name: "Marcus Silva",
      rating: 5,
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop",
      quote: "Best futsal shoes I've ever worn. The grip is incredible!",
    },
    {
      name: "Elena Rodriguez",
      rating: 5,
      image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop",
      quote: "Super comfortable and stylish. Worth every penny.",
    },
    {
      name: "Ahmed Khan",
      rating: 5,
      image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop",
      quote: "My performance improved significantly with these shoes.",
    },
  ];

  return (
    <div className="min-h-screen">
      <Navbar />

      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${heroImage})` }}
        >
          <div className="absolute inset-0 bg-background/30 backdrop-blur-[2px]"></div>
        </div>

        <div className="relative z-10 text-center px-4 animate-fade-in">
          <h1 className="text-5xl md:text-7xl font-bold mb-6 text-primary drop-shadow-lg">Play with Precision.</h1>
          <p className="text-xl text-gray-800 md:text-2xl mb-8 text-foreground font-medium max-w-2xl mx-auto">Discover the latest collection of futsal shoes built for speed and control.</p>
          <Link to="/products">
            <Button
              variant="hero"
              size="lg"
              className="text-lg px-8 py-6"
            >
              Shop Now
            </Button>
          </Link>
        </div>
      </section>

      {/* Highlights Section */}
      <section className="py-20 bg-sport-gray">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {highlights.map((highlight, index) => (
              <Card
                key={index}
                className="p-8 text-center hover-lift border-2 border-transparent hover:border-primary transition-all duration-300"
              >
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-sport-green-light mb-4">
                  <highlight.icon className="h-8 w-8 text-primary" />
                </div>
                <h3 className="text-xl font-bold mb-2">{highlight.title}</h3>
                <p className="text-muted-foreground">{highlight.description}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 bg-gradient-to-br from-sport-green-light to-background">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold text-center mb-12">What Our Players Say</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <Card
                key={index}
                className="p-6 bg-card hover-lift animate-fade-in"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="flex items-center mb-4">
                  <img
                    src={testimonial.image}
                    alt={testimonial.name}
                    className="w-12 h-12 rounded-full mr-4 object-cover"
                  />
                  <div>
                    <h4 className="font-semibold">{testimonial.name}</h4>
                    <div className="flex">
                      {[...Array(testimonial.rating)].map((_, i) => (
                        <Star
                          key={i}
                          className="h-4 w-4 fill-primary text-primary"
                        />
                      ))}
                    </div>
                  </div>
                </div>
                <p className="italic text-muted-foreground">"{testimonial.quote}"</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 hero-gradient">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold mb-6 text-primary-foreground">Ready to Elevate Your Game?</h2>
          <p className="text-xl mb-8 text-primary-foreground/90 max-w-2xl mx-auto">Browse our full collection and find the perfect pair for your style.</p>
          <Link to="/products">
            <Button
              variant="outline"
              size="lg"
              className="bg-background text-primary hover:bg-background/90 border-2 text-lg px-8 py-6"
            >
              View All Products
            </Button>
          </Link>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Home;
