import React from "react";
import { Code, Palette, Smartphone, ExternalLink, Github, Mail, Linkedin } from "lucide-react";

const About = ({ hasAnimated }) => {
  const features = [
    {
      icon: <Code className="w-8 h-8 mb-4 text-black"></Code>,
      title: "Clean Code",
      description:
        "Writing maintainable, scalable code following best practices",
    },
    {
      icon: <Palette className="w-8 h-8 mb-4 text-black" />,
      title: "UI/UX Design",
      description:
        "Creating beautiful and intuitive user interfaces with modern design principles",
    },
    {
      icon: <Smartphone className="w-8 h-8 mb-4 text-black" />,
      title: "Responsive Design",
      description:
        "Building mobile-first applications that work seamlessly across all devices",
    },
    {
      icon: <ExternalLink className="w-8 h-8 mb-4 text-black" />,
      title: "Performance",
      description:
        "Optimizing applications for fast loading and smooth user experience",
    },
  ];

  return (
    <section id="about" className="py-16 px-6 bg-gray-50">
      <div className="max-w-6xl mx-auto">
        <div
          className={`transition-all duration-1000 delay-200 ${
            (hasAnimated?.about)
              ? "opacity-100 translate-y-0"
              : "opacity-0 translate-y-10"
          }`}
        >
          <h2 className="text-4xl font-bold mb-12 text-center">About Me</h2>
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <p className="text-lg text-gray-700 mb-6 ">
                I’m a frontend developer passionate about crafting beautiful,
                performant, and intuitive web experiences using modern
                technologies.
              </p>
              <p className="text-lg text-gray-700 mb-6 ">
                I’m a frontend developer passionate about crafting beautiful,
                performant, and intuitive web experiences using modern
                technologies.
              </p>
              <div className="flex space-x-4">
                <Github className="w-6 h-6 text-gray-600 hover:text-black cursor-pointer transition-colors"></Github>
                <Linkedin className="w-6 h-6 text-gray-600 hover:text-black cursor-pointer transition-colors"></Linkedin>
                <Mail className="w-6 h-6 text-gray-600 hover:text-black cursor-pointer transition-colors"></Mail>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-6">
                {features.map((feature, index)=>(
                    <div key={index} className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
                        {feature.icon}
                        <h3 className="font-semibold mb-2"> {feature.title}
                            <p className="text-gray-600 text-sm">{feature.description}</p>
                        </h3>
                    </div>
                ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
