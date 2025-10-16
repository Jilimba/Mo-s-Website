import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import heroImage from "@/assets/hero-desert.jpg";

const About = () => {
  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-start justify-center overflow-hidden pt-24">
        <div 
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${heroImage})` }}
        >
          <div className="absolute inset-0 bg-gradient-to-b from-black/65 via-black/55 to-background" />
        </div>
        
        <div className="relative z-10 px-4 w-full animate-fade-in">
          <div className="max-w-6xl mx-auto">
            <Link 
              to="/"
              className="inline-flex items-center gap-2 text-white/80 hover:text-white transition-colors mb-8"
            >
              <ArrowLeft className="h-5 w-5" />
              Back to Home
            </Link>
            
            <h1 className="chalk-heading text-5xl md:text-7xl font-bold mb-16 text-white">
              About
            </h1>
            
            <div className="ml-auto max-w-xl space-y-6 text-base text-white/90 leading-relaxed" style={{ transform: 'rotate(1deg)' }}>
              <p>
                Mondhliwethu is a creative visionary who explores the intersection of sound, sight, and feeling through various artistic mediums. This portfolio represents a journey through different dimensions of human experience.
              </p>
              
              <p>
                Through photography, music, and poetry, Mondhliwethu captures moments that speak to the soul, blending technical skill with emotional depth. Each piece is crafted to evoke a response, to make you pause and truly experience the world through a different lens.
              </p>
              
              <p>
                The philosophy behind this work is rooted in the belief that art should not only be observed but felt—a rebellion against passive consumption and a call to genuine connection with the world around us.
              </p>
              
              <p className="text-white/70 italic mt-8">
                "Umntu Ngumuntu Ngabantu" - A person is a person through other people
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-16 text-center text-muted-foreground">
        <p>&copy; 2025 Mondhliwethu. All rights reserved.</p>
      </footer>
    </div>
  );
};

export default About;
