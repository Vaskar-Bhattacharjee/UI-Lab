import { Hero } from "./Components/ui/hero";
import { Bento } from "./Components/ui/bento/bento";
import Work from "./Components/ui/work/work";
import Testimonials from "./Components/ui/testimonial/testimonial";
import { Pricing } from "./Components/ui/pricing/pricing";
import { TechStack } from "./Components/ui/process/process";
import { About } from "./Components/ui/about/about";
import { FAQ } from "./Components/ui/faq/faq";
import { Footer } from "./Components/ui/footer/footer";

export default function Home() {
  return (
    <div className="min-h-screen w-full flex flex-col items-center justify-center bg-neutral-950">
      <Hero />
      <Bento />
      <Work />
      <Testimonials />
      <TechStack />
      <Pricing />
      <About imageSrc="https://images.pexels.com/photos/6804068/pexels-photo-6804068.jpeg" imageAlt="About Us" />
      <FAQ />
      <Footer />
    </div>
  );
}
