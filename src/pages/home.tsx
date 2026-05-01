import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel";
import { motion } from "framer-motion";
import { Phone, Menu, Check, ChevronDown } from "lucide-react";
import { FaFacebookF, FaInstagram, FaTiktok, FaYoutube } from "react-icons/fa";
import { Link } from "wouter";

// Import images
import heroImg from "@/assets/hero.png";
import stylistImg from "@/assets/stylist.png";
import teamImg from "@/assets/team.png";
import makeupLessonImg from "@/assets/makeup-lesson.png";
import personalMakeoverImg from "@/assets/personal-makeover.png";
import bridalBeautyImg from "@/assets/bridal-beauty.png";
import hairstylingImg from "@/assets/hairstyling.png";
import hairColoringImg from "@/assets/hair-coloring.png";
import skincareImg from "@/assets/skincare.png";
import highlightsImg from "@/assets/highlights.png";

const BOOKING_LINK = "https://na1.meevo.com/CustomerPortal/onlinebooking/booking/guestinfo?tenantId=201398&locationId=203656";

export default function Home() {
  const [isScrolled, setIsScrolled] = useState(false);

  // Simple scroll effect for nav
  if (typeof window !== "undefined") {
    window.onscroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
  }

  const fadeIn = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
  };

  const staggerContainer = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const services = [
    { title: "Makeup Lesson", desc: "Orcinteger faucibus odio cursus sitenim egestas ele imperdiet etiam eltrices.", img: makeupLessonImg },
    { title: "Personal Make-Over", desc: "Orcinteger faucibus odio cursus sitenim egestas ele imperdiet etiam eltrices.", img: personalMakeoverImg },
    { title: "Bridal Beauty", desc: "Orcinteger faucibus odio cursus sitenim egestas ele imperdiet etiam eltrices.", img: bridalBeautyImg },
    { title: "Hairstyling", desc: "Orcinteger faucibus odio cursus sitenim egestas ele imperdiet etiam eltrices.", img: hairstylingImg },
    { title: "Hair Coloring", desc: "Orcinteger faucibus odio cursus sitenim egestas ele imperdiet etiam eltrices.", img: hairColoringImg },
    { title: "Skincare", desc: "Orcinteger faucibus odio cursus sitenim egestas ele imperdiet etiam eltrices.", img: skincareImg },
    { title: "Highlights", desc: "Achieve sun-kissed, dimensional hair with expertly applied highlights that enhance your natural color and add vibrant depth.", img: highlightsImg },
    { title: "Precision Haircuts", desc: "Our stylists craft tailored haircuts that perfectly complement your features, ensuring a polished, flattering finish.", img: stylistImg }, // Reusing image
    { title: "Brazilian Blowouts", desc: "Enjoy smooth, frizz-free hair with our signature Brazilian blowout, leaving your hair sleek, shiny, and easy to manage.", img: hairColoringImg }, // Reusing image
    { title: "Hair Extensions", desc: "Add instant length and volume with our premium hair extensions, custom-fitted for a seamless, natural look.", img: hairstylingImg }, // Reusing image
    { title: "Hairstyle", desc: "Whether for a special occasion or everyday elegance, our stylists create stunning hairstyles that reflect your personal style.", img: hairstylingImg }, // Reusing image
    { title: "Makeup", desc: "Enhance your natural beauty with our professional makeup services, perfect for any event or simply to feel your best.", img: makeupLessonImg }, // Reusing image
  ];

  const testimonials = [
    { name: "Harper Silverman", text: "I have been meaning to leave a review for a while. I am a regular customer of Gloss & Glam Hair Spa LA and I just went there for a Brazilian blowout. I can honestly say I get the best salon experience every time I go! The salon itself is gorgeous with great staff, and incredibly relaxing." },
    { name: "Donna Simani", text: "I was looking for a hairstylist that was able to create an old hollywood look, and was very specific on the look. I met Mona at the salon, she was recommended by a good friend. Mona was able to replicate the picture I brought in! So thankful she was able to recreate the look. Mona is beyond talented! Thank you Mona and the owner Lida!" },
    { name: "Cheryl Ann", text: "Koray turned this brunette into a blonde in 2 sessions without ruining my hair. The first time he worked on my hair I knew he was good ( I grew up with a hairstylist Mother ) so I trusted him to do this. He’s excellent. Koray also gave me and my daughter-in-law amazing hair cuts. I highly recommend him." },
    { name: "Nita Miller", text: "Fabulous experience!! Lida is a master in her craft and has incredible experience in beauty. I had my eyebrows and hair done and will be a forever customer. The first time she did my eyebrows she recommended darkening them and they look so beautiful." },
    { name: "Judy Kagen", text: "Oh my goodness, I just had the most incredible experience at Gloss & Glam Hair Spa, and I can't wait to shout it from the rooftops! From the second I stepped into the salon, I felt like I was walking into a haven of style and sophistication." },
    { name: "Amin (Aminjo)", text: "Gloss & Glam Hair Spa LA is my go-to hair salon in LA! Their stylists are incredibly skilled and always give me the perfect haircut . The salon has a chic and modern atmosphere, making every visit a delightful experience." },
  ];

  return (
    <div className="min-h-[100dvh] flex flex-col font-sans text-foreground">
      {/* 1. Top Utility Bar */}
      <div className="bg-zinc-950 text-white text-xs py-2 px-4 md:px-8 lg:px-16 flex justify-between items-center">
        <div className="hidden sm:flex items-center gap-4">
          <a href="#" className="hover:text-primary transition-colors"><FaFacebookF /></a>
          <a href="#" className="hover:text-primary transition-colors"><FaInstagram /></a>
          <a href="#" className="hover:text-primary transition-colors"><FaTiktok /></a>
          <a href="#" className="hover:text-primary transition-colors"><FaYoutube /></a>
        </div>
        <div className="flex items-center gap-2 sm:ml-auto w-full sm:w-auto justify-center sm:justify-end font-medium">
          <Phone className="w-3 h-3 text-primary" />
          <a href="tel:3234244224" className="hover:text-primary transition-colors">PHONE: (323) 424-4224</a>
        </div>
      </div>

      {/* 2. Header / Nav */}
      <header className={`sticky top-0 z-50 bg-white transition-shadow duration-300 ${isScrolled ? "shadow-md" : "border-b border-gray-100"}`}>
        <div className="px-4 md:px-8 lg:px-16 py-4 flex flex-col items-center justify-center relative">
          
          <div className="w-full flex items-center justify-between md:justify-center mb-4">
            <Sheet>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon" className="md:hidden">
                  <Menu className="w-6 h-6" />
                </Button>
              </SheetTrigger>
              <SheetContent side="left" className="w-[300px] flex flex-col gap-6 pt-12">
                <a href="#" className="font-serif text-lg border-b pb-2">HAIR SALON</a>
                <a href="#" className="font-serif text-lg border-b pb-2">MAKEUP STUDIO</a>
                <a href="#" className="font-serif text-lg border-b pb-2">HEAD SPA</a>
                <a href="#" className="font-serif text-lg border-b pb-2">ABOUT US</a>
                <a href={BOOKING_LINK} target="_blank" rel="noreferrer" className="font-serif text-lg text-primary border-b pb-2">BOOK AN APPOINTMENT</a>
                <a href="#" className="font-serif text-lg border-b pb-2">CONTACT US</a>
              </SheetContent>
            </Sheet>

            <Link href="/" className="flex flex-col items-center group">
              <span className="font-serif text-2xl md:text-4xl tracking-widest uppercase text-black group-hover:text-primary transition-colors">Gloss & Glam</span>
              <span className="text-[10px] md:text-xs tracking-[0.3em] text-muted-foreground mt-1">HAIR SALON & HEAD SPA</span>
            </Link>

            <div className="w-10 md:hidden"></div> {/* Spacer for mobile centering */}
          </div>

          <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-gray-800 tracking-wide uppercase">
            <a href="#" className="hover:text-primary transition-colors flex items-center gap-1">HAIR SALON <ChevronDown className="w-3 h-3"/></a>
            <a href="#" className="hover:text-primary transition-colors flex items-center gap-1">MAKEUP STUDIO <ChevronDown className="w-3 h-3"/></a>
            <a href="#" className="hover:text-primary transition-colors">HEAD SPA</a>
            <a href="#" className="hover:text-primary transition-colors flex items-center gap-1">ABOUT US <ChevronDown className="w-3 h-3"/></a>
            <a href={BOOKING_LINK} target="_blank" rel="noreferrer" className="text-primary hover:text-primary/80 transition-colors">BOOK AN APPOINTMENT</a>
            <a href="#" className="hover:text-primary transition-colors">CONTACT US</a>
          </nav>
        </div>
      </header>

      {/* 3. Hero */}
      <section className="relative w-full h-[70vh] md:h-[80vh] flex items-center">
        <div className="absolute inset-0 z-0">
          <img src={heroImg} alt="Luxury Hair Salon Interior" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-black/40"></div>
        </div>
        <div className="relative z-10 px-4 md:px-8 lg:px-16 w-full max-w-7xl mx-auto">
          <motion.div 
            initial="hidden"
            animate="visible"
            variants={fadeIn}
            className="max-w-2xl text-center md:text-left"
          >
            <h1 className="font-serif text-5xl md:text-7xl lg:text-8xl text-white mb-6 leading-tight drop-shadow-md">
              Premium Hair Salon
            </h1>
            <Button asChild size="lg" className="bg-primary hover:bg-primary/90 text-white tracking-widest uppercase rounded-[5px]">
              <a href={BOOKING_LINK} target="_blank" rel="noreferrer">BOOK NOW &rsaquo;</a>
            </Button>
          </motion.div>
        </div>
      </section>

      {/* 4. About / Intro */}
      <section className="py-20 md:py-32 px-4 md:px-8 lg:px-16 bg-white">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-24 items-center">
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={fadeIn}
            className="relative"
          >
            <img src={stylistImg} alt="Professional Hairstylist" className="w-full h-auto aspect-[3/4] object-cover rounded-sm shadow-xl" />
            <div className="absolute -bottom-6 -right-6 w-48 h-48 bg-muted -z-10 rounded-sm"></div>
          </motion.div>
          
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={fadeIn}
            className="flex flex-col items-start"
          >
            <span className="text-primary text-xs font-bold tracking-widest uppercase mb-3">EXPERIENCE EXCELLENCE</span>
            <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl text-foreground mb-6">Gloss & Glam</h2>
            <p className="text-muted-foreground leading-relaxed mb-8 text-lg">
              Welcome to Gloss & Glam Hair Salon & Head Spa in Los Angeles, where luxury meets artistry in the heart of Beverly Grove, Serving Beverly Hills, West Hollywood, Hancock Park and surrounding area. Our salon is more than just a place to get your hair done—it’s a sanctuary of style, creativity, and personalized care, designed to help you look and feel your absolute best. At Gloss & Glam, we believe that beauty is an art form, and we are dedicated to creating exquisite looks that enhance your natural beauty and reflect your unique personality.
            </p>
            <Button asChild variant="outline" className="rounded-[5px] border-gray-300 hover:bg-gray-50 tracking-widest uppercase text-xs px-8 py-6">
              <a href="#">LEARN MORE</a>
            </Button>
          </motion.div>
        </div>
      </section>

      {/* 5. Signature Services */}
      <section className="py-20 md:py-32 px-4 md:px-8 lg:px-16 bg-muted/40">
        <div className="max-w-7xl mx-auto text-center mb-16">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeIn}>
            <span className="text-primary text-xs font-bold tracking-widest uppercase mb-3 block">OUR SIGNATURE SERVICES</span>
            <h2 className="font-serif text-4xl md:text-5xl text-foreground mb-6">What We Can Do for You</h2>
            <p className="text-muted-foreground max-w-3xl mx-auto text-lg">
              At Gloss & Glam, we specialize in creating luxurious hair transformations that leave you feeling confident and radiant. Our services are designed to enhance your natural beauty and provide you with an exceptional salon experience.
            </p>
          </motion.div>
        </div>

        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          variants={staggerContainer}
          className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {services.map((service, idx) => (
            <motion.div key={idx} variants={fadeIn} className="group">
              <Card className="border-none shadow-none bg-transparent overflow-hidden h-full flex flex-col">
                <div className="overflow-hidden rounded-sm aspect-square mb-6">
                  <img src={service.img} alt={service.title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
                </div>
                <CardContent className="p-0 flex-grow flex flex-col items-center text-center">
                  <a href="#" className="text-primary text-[10px] font-bold tracking-widest uppercase mb-3 hover:text-primary/80 transition-colors">VIEW DETAIL &rsaquo;</a>
                  <h3 className="font-serif text-2xl text-foreground mb-3">{service.title}</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">{service.desc}</p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* 6. Why Choose Us */}
      <section className="py-20 md:py-32 px-4 md:px-8 lg:px-16 bg-white">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24 items-center">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeIn} className="order-2 lg:order-1">
            <img src={teamImg} alt="Gloss and Glam Team" className="w-full h-auto aspect-square object-cover rounded-sm shadow-xl" />
          </motion.div>
          
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeIn} className="order-1 lg:order-2">
            <span className="text-primary text-xs font-bold tracking-widest uppercase mb-3 block">WHY US</span>
            <h2 className="font-serif text-4xl md:text-5xl text-foreground mb-6">Why Choose Gloss & Glam?</h2>
            
            <div className="text-muted-foreground space-y-6 mb-8 text-lg">
              <p>Choosing Gloss & Glam Hair Salon and Head Spa means choosing a salon that values quality, creativity, and customer satisfaction above all else. Our prime location in near Beverly Hills and West Hollywood area makes us a convenient choice for clients seeking top-tier salon services in a luxurious setting. We are proud to be a part of this vibrant community and to serve a diverse clientele that includes locals, celebrities, and visitors from around the world.</p>
              <p>We invite you to experience the difference at Gloss & Glam. Whether you're a regular client or visiting us for the first time, we are here to provide you with exceptional service and beautiful results that exceed your expectations.</p>
            </div>

            <ul className="space-y-4">
              {[
                "Expert Stylists for your haircut, color, makeup & more",
                "Luxury Experience",
                "Personalized Services for Hair and Makeup",
                "Commitment to Excellence"
              ].map((item, idx) => (
                <li key={idx} className="flex items-center gap-3">
                  <div className="bg-primary/10 p-1.5 rounded-full">
                    <Check className="w-4 h-4 text-primary" />
                  </div>
                  <span className="text-foreground font-medium">{item}</span>
                </li>
              ))}
            </ul>
          </motion.div>
        </div>
      </section>

      {/* 7. Testimonials */}
      <section className="py-20 md:py-32 px-4 md:px-8 lg:px-16 bg-muted/30 overflow-hidden">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <span className="text-primary text-xs font-bold tracking-widest uppercase mb-3 block">TESTIMONIAL</span>
            <h2 className="font-serif text-4xl md:text-5xl text-foreground">Our Customers Love Us.</h2>
          </div>

          <Carousel
            opts={{
              align: "start",
              loop: true,
            }}
            className="w-full"
          >
            <CarouselContent className="-ml-2 md:-ml-4">
              {testimonials.map((testimonial, index) => (
                <CarouselItem key={index} className="pl-2 md:pl-4 md:basis-1/2 lg:basis-1/3">
                  <div className="p-1 h-full">
                    <Card className="h-full border-none shadow-sm hover:shadow-md transition-shadow bg-white rounded-sm">
                      <CardContent className="p-8 flex flex-col h-full">
                        <div className="flex text-primary mb-6">
                          {"★★★★★".split("").map((star, i) => (
                            <span key={i} className="text-lg">{star}</span>
                          ))}
                        </div>
                        <p className="text-muted-foreground italic flex-grow mb-8 text-sm md:text-base leading-relaxed">
                          "{testimonial.text.length > 250 ? testimonial.text.substring(0, 250) + "..." : testimonial.text}"
                        </p>
                        <div className="flex items-center gap-4 mt-auto">
                          <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center text-primary font-serif text-xl font-bold">
                            {testimonial.name.charAt(0)}
                          </div>
                          <span className="font-bold text-foreground">{testimonial.name}</span>
                        </div>
                      </CardContent>
                    </Card>
                  </div>
                </CarouselItem>
              ))}
            </CarouselContent>
            <div className="flex justify-center gap-4 mt-12">
              <CarouselPrevious className="static transform-none bg-white border-gray-200 hover:bg-gray-50 hover:text-primary" />
              <CarouselNext className="static transform-none bg-white border-gray-200 hover:bg-gray-50 hover:text-primary" />
            </div>
          </Carousel>
        </div>
      </section>

      {/* 8. CTA Banner */}
      <section className="py-20 px-4 md:px-8 bg-primary text-center">
        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeIn} className="max-w-3xl mx-auto flex flex-col items-center">
          <h2 className="font-serif text-3xl md:text-5xl text-white mb-8 leading-tight">
            Ready to Look & Feel Your Best?
          </h2>
          <Button asChild size="lg" className="bg-white text-black hover:bg-gray-100 tracking-widest uppercase rounded-full px-8 py-6 h-auto font-semibold">
            <a href={BOOKING_LINK} target="_blank" rel="noreferrer">BOOK AN APPOINTMENT</a>
          </Button>
        </motion.div>
      </section>

      {/* 9. Footer */}
      <footer className="bg-zinc-950 text-white pt-20 pb-8 px-4 md:px-8 lg:px-16">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          <div>
            <div className="flex flex-col items-start mb-6">
              <span className="font-serif text-2xl tracking-widest uppercase text-white">Gloss & Glam</span>
              <span className="text-[10px] tracking-[0.3em] text-gray-400 mt-1">HAIR SALON & HEAD SPA</span>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed">
              A sanctuary of style, creativity, and personalized care, designed to help you look and feel your absolute best in Beverly Grove.
            </p>
          </div>
          
          <div>
            <h4 className="font-serif text-xl mb-6">Contact Us</h4>
            <address className="not-italic text-gray-400 space-y-3 text-sm">
              <p>8500 Beverly Blvd, Suite 100</p>
              <p>Los Angeles, CA 90048</p>
              <p className="text-primary font-medium text-base mt-4">
                <a href="tel:3234244224">(323) 424-4224</a>
              </p>
            </address>
          </div>

          <div>
            <h4 className="font-serif text-xl mb-6">Opening Hours</h4>
            <ul className="text-gray-400 space-y-3 text-sm">
              <li className="flex justify-between border-b border-gray-800 pb-2"><span>Mon - Sat</span> <span>10:00 AM - 7:00 PM</span></li>
              <li className="flex justify-between pt-2"><span>Sunday</span> <span>Closed</span></li>
            </ul>
          </div>

          <div>
            <h4 className="font-serif text-xl mb-6">Quick Links</h4>
            <ul className="space-y-3 text-sm">
              <li><a href="#" className="text-gray-400 hover:text-primary transition-colors">Hair Salon</a></li>
              <li><a href="#" className="text-gray-400 hover:text-primary transition-colors">Makeup Studio</a></li>
              <li><a href="#" className="text-gray-400 hover:text-primary transition-colors">Head Spa</a></li>
              <li><a href="#" className="text-gray-400 hover:text-primary transition-colors">About Us</a></li>
              <li><a href={BOOKING_LINK} target="_blank" rel="noreferrer" className="text-gray-400 hover:text-primary transition-colors">Book Online</a></li>
            </ul>
          </div>
        </div>

        <div className="max-w-7xl mx-auto pt-8 border-t border-gray-900 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-gray-500">
          <p>&copy; 2026 Gloss & Glam Hair Salon & Head Spa. All rights reserved.</p>
          <div className="flex gap-4">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
