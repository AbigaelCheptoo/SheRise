import { Button } from "@/components/ui/button";
import { ArrowRight, Users, BookOpen, Heart } from "lucide-react";
import heroImage from "@/assets/hero-empowerment.jpg";

const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <img src={heroImage} alt="Empowered women collaborating" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-black/40" />
      </div>

      {/* Content */}
      <div className="container relative z-10 px-4 py-20 mx-auto">
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2 px-4 py-2 mb-6 rounded-full bg-purple-100 border border-purple-300 backdrop-blur-sm">
            <Heart className="w-4 h-4 text-purple-600" />
            <span className="text-sm font-medium text-purple-600">SDG 5: Gender Equality</span>
          </div>

          <h1 className="text-5xl md:text-6xl font-bold mb-6 leading-tight">
            Empowering Women Through <span className="text-purple-600">Community & Support</span>
          </h1>

          <p className="text-xl text-gray-200 mb-8 leading-relaxed">
            Sherise is your platform for growth, connection, and empowerment. Access resources, 
            education, mentorship, and a supportive community dedicated to advancing gender equality.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 mb-12">
            <Button className="gap-2 shadow-lg bg-purple-600 hover:bg-purple-700">
              Join Community <ArrowRight className="w-4 h-4" />
            </Button>
            <Button className="gap-2 border border-purple-600 text-purple-600 hover:bg-purple-50">
              Explore Resources
            </Button>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-6">
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-purple-600">
                <Users className="w-5 h-5" />
                <span className="text-3xl font-bold">10K+</span>
              </div>
              <p className="text-sm text-gray-200">Active Members</p>
            </div>

            <div className="space-y-2">
              <div className="flex items-center gap-2 text-purple-600">
                <BookOpen className="w-5 h-5" />
                <span className="text-3xl font-bold">500+</span>
              </div>
              <p className="text-sm text-gray-200">Resources</p>
            </div>

            <div className="space-y-2">
              <div className="flex items-center gap-2 text-purple-600">
                <Heart className="w-5 h-5" />
                <span className="text-3xl font-bold">95%</span>
              </div>
              <p className="text-sm text-gray-200">Success Rate</p>
            </div>
          </div>
        </div>
      </div>

      {/* Decorative Elements */}
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-purple-600/10 rounded-full blur-3xl -z-10" />
      <div className="absolute top-20 right-20 w-64 h-64 bg-indigo-600/10 rounded-full blur-3xl -z-10" />
    </section>
  );
};

export default Hero;
