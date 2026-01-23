import { motion, AnimatePresence } from "framer-motion";
import { Link as ScrollLink } from "react-scroll";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { ArrowRight, Code, Palette, Smartphone, Mail, Globe, ExternalLink, ChevronLeft, ChevronRight } from "lucide-react";
import { useContact } from "@/hooks/use-contact";
import { useQuery } from "@tanstack/react-query";
import { api, type MessageInput } from "@shared/routes";
import { type Project } from "@shared/schema";
import { useState } from "react";

import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Section } from "@/components/Section";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function Home() {
  const contactMutation = useContact();
  const [currentProjectIndex, setCurrentProjectIndex] = useState(0);
  const totalProjects = 8;
  
  const { data: projects } = useQuery<Project[]>({
    queryKey: ["/api/projects"],
  });

  const nextProject = () => {
    setCurrentProjectIndex((prev) => (prev + 1) % totalProjects);
  };

  const prevProject = () => {
    setCurrentProjectIndex((prev) => (prev - 1 + totalProjects) % totalProjects);
  };
  
  const form = useForm<MessageInput>({
    resolver: zodResolver(api.contact.create.input),
    defaultValues: {
      name: "",
      email: "",
      message: "",
    },
  });

  function onSubmit(data: MessageInput) {
    contactMutation.mutate(data, {
      onSuccess: () => form.reset(),
    });
  }

  return (
    <div className="min-h-screen bg-background text-foreground selection:bg-primary/10">
      <Navbar />

      {/* Hero Section */}
      <section id="home" className="pt-32 pb-20 md:pt-48 md:pb-32 px-4 overflow-hidden relative">
        <div className="absolute top-0 right-0 -z-10 w-full h-full bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-primary/5 via-background to-background" />
        
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="max-w-3xl"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-secondary/50 border border-border text-sm font-medium text-muted-foreground mb-6">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
              </span>
              Available for freelance work
            </div>
            
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tight mb-8 text-balance">
              Design driven<br />
              <span className="text-muted-foreground">Engineering.</span>
            </h1>
            
            <p className="text-xl text-muted-foreground max-w-2xl mb-10 leading-relaxed">
              Hi, I'm <span className="text-foreground font-semibold">Said Boulaouad</span>. 
              I craft digital experiences that combine minimalist aesthetics with robust engineering.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <ScrollLink to="contact" smooth={true} duration={500} offset={-80}>
                <Button size="lg" className="rounded-full px-8 text-lg h-14 w-full sm:w-auto">
                  Start a Project
                </Button>
              </ScrollLink>
              <ScrollLink to="services" smooth={true} duration={500} offset={-80}>
                <Button variant="outline" size="lg" className="rounded-full px-8 text-lg h-14 w-full sm:w-auto group">
                  View Services
                  <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                </Button>
              </ScrollLink>
            </div>
          </motion.div>
        </div>
      </section>

      {/* About Section */}
      <Section id="about" className="bg-secondary/30">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="relative group perspective-1000">
            <div className="absolute -inset-4 bg-gradient-to-r from-primary/20 to-purple-500/20 rounded-2xl blur-xl opacity-50 group-hover:opacity-100 transition duration-1000"></div>
            <div className="relative aspect-[4/5] bg-muted rounded-2xl overflow-hidden shadow-2xl">
              <div className="relative h-full w-full">
                <AnimatePresence mode="popLayout">
                  {[1, 2, 3, 4, 5, 6, 7, 8].map((i, idx) => {
                    const isCurrent = idx === currentProjectIndex;
                    return (
                      <motion.img
                        key={i}
                        src={`/projects/project${i}.jpg`}
                        alt={`Project ${i}`}
                        initial={{ opacity: isCurrent ? 1 : 0, scale: isCurrent ? 1 : 0.8, x: 0 }}
                        animate={{ 
                          opacity: isCurrent ? 1 : 0.2, 
                          scale: isCurrent ? 1 : 0.9,
                          x: isCurrent ? 0 : (idx < currentProjectIndex ? -100 : 100),
                          zIndex: isCurrent ? 40 : 10 - Math.abs(idx - currentProjectIndex)
                        }}
                        exit={{ opacity: 0, scale: 0.8 }}
                        whileHover={isCurrent ? { 
                          scale: 1.1, 
                          transition: { type: "spring", stiffness: 300, damping: 20 }
                        } : {}}
                        className={`absolute inset-0 w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-500 shadow-xl border-2 border-background/20 ${isCurrent ? 'cursor-pointer' : 'pointer-events-none'}`}
                        style={{ 
                          transformOrigin: "center center"
                        }}
                      />
                    );
                  })}
                </AnimatePresence>
                
                {/* Navigation Buttons */}
                <div className="absolute inset-x-0 bottom-6 flex justify-center gap-4 z-50">
                  <Button 
                    size="icon" 
                    variant="secondary" 
                    className="rounded-full shadow-lg hover:scale-110 transition-transform"
                    onClick={prevProject}
                  >
                    <ChevronLeft className="w-6 h-6" />
                  </Button>
                  <Button 
                    size="icon" 
                    variant="secondary" 
                    className="rounded-full shadow-lg hover:scale-110 transition-transform"
                    onClick={nextProject}
                  >
                    <ChevronRight className="w-6 h-6" />
                  </Button>
                </div>
              </div>
            </div>
          </div>
          
          <div>
            <h2 className="text-3xl md:text-4xl font-bold mb-6">About Me</h2>
            <div className="space-y-6 text-lg text-muted-foreground">
              <p>
                I am a freelance designer and web engineer focused on creating clean, functional, 
                and well-structured websites.
              </p>
              <p>
                My approach is holistic: I don't just write code, and I don't just draw screens. 
                I combine strong design principles with solid web engineering to deliver efficient, 
                scalable, and user-friendly digital solutions.
              </p>
              <div className="grid grid-cols-2 gap-6 mt-8">
                <div>
                  <h4 className="text-2xl font-bold text-foreground mb-1">5+</h4>
                  <span className="text-sm">Years Experience</span>
                </div>
                <div>
                  <h4 className="text-2xl font-bold text-foreground mb-1">50+</h4>
                  <span className="text-sm">Projects Delivered</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Section>

      {/* Services Section */}
      <Section id="services">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Services</h2>
          <p className="text-muted-foreground">
            Specialized solutions tailored to your digital needs.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          <ServiceCard 
            icon={<Palette className="w-6 h-6" />}
            title="UI / UX Design"
            description="Creating intuitive interfaces and meaningful user experiences that delight and convert."
          />
          <ServiceCard 
            icon={<Globe className="w-6 h-6" />}
            title="Web Design"
            description="Landing Pages, Corporate Websites, and Personal Portfolios that tell your story."
          />
          <ServiceCard 
            icon={<Code className="w-6 h-6" />}
            title="Logo Design"
            description="Crafting memorable visual identities that capture the essence of your brand."
          />
          <ServiceCard 
            icon={<Smartphone className="w-6 h-6" />}
            title="Visual Identity"
            description="Comprehensive advertising interfaces and branding systems for consistent presence."
          />
        </div>
      </Section>

      {/* Contact Section */}
      <Section id="contact" className="bg-primary text-primary-foreground">
        <div className="grid md:grid-cols-2 gap-16">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold mb-6">Let's work together</h2>
            <p className="text-primary-foreground/70 mb-8 text-lg">
              Have a project in mind? I'd love to hear about it. Send me a message 
              and I'll get back to you as soon as possible.
            </p>
            
            <div className="space-y-6">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-primary-foreground/10 flex items-center justify-center">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <div className="font-medium">Email</div>
                  <a href="mailto:sbld2445@gmail.com" className="text-primary-foreground/70 hover:text-white transition-colors">
                    sbld2445@gmail.com
                  </a>
                </div>
              </div>
              
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-primary-foreground/10 flex items-center justify-center">
                  <Globe className="w-5 h-5" />
                </div>
                <div>
                  <div className="font-medium">Socials</div>
                  <div className="flex gap-3 mt-1 text-primary-foreground/70">
                    <a href="https://linkedin.com" target="_blank" className="hover:text-white transition-colors">LinkedIn</a>
                    <span>•</span>
                    <a href="https://github.com" target="_blank" className="hover:text-white transition-colors">GitHub</a>
                    <span>•</span>
                    <a href="https://instagram.com" target="_blank" className="hover:text-white transition-colors">Instagram</a>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <Card className="border-none shadow-xl bg-background text-foreground">
            <CardHeader>
              <CardTitle>Send a Message</CardTitle>
            </CardHeader>
            <CardContent>
              <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                  <FormField
                    control={form.control}
                    name="name"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Name</FormLabel>
                        <FormControl>
                          <Input placeholder="John Doe" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="email"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Email</FormLabel>
                        <FormControl>
                          <Input placeholder="john@example.com" type="email" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="message"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Message</FormLabel>
                        <FormControl>
                          <Textarea 
                            placeholder="Tell me about your project..." 
                            className="min-h-[120px] resize-none" 
                            {...field} 
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <Button 
                    type="submit" 
                    className="w-full" 
                    disabled={contactMutation.isPending}
                  >
                    {contactMutation.isPending ? "Sending..." : "Send Message"}
                  </Button>
                </form>
              </Form>
            </CardContent>
          </Card>
        </div>
      </Section>

      <Footer />
    </div>
  );
}

function ServiceCard({ icon, title, description }: { icon: React.ReactNode, title: string, description: string }) {
  return (
    <Card className="group hover:border-primary/50 transition-all duration-300 hover:shadow-lg h-full">
      <CardContent className="pt-6">
        <div className="w-12 h-12 rounded-xl bg-secondary flex items-center justify-center mb-4 group-hover:bg-primary group-hover:text-primary-foreground transition-colors duration-300">
          {icon}
        </div>
        <h3 className="text-xl font-bold mb-2">{title}</h3>
        <p className="text-muted-foreground">{description}</p>
      </CardContent>
    </Card>
  );
}
