import CTA from "@/components/CTA";
import Features from "@/components/Features";
import Footer from "@/components/Footer";
import Hero from "@/components/Hero";
import Pricing from "@/components/Pricing";
import Testimonials from "@/components/Testimonials";
import PublicNav from "@/shared/PublicNav";


export default function Home() {
  return (
    <div>
     <PublicNav/>
     <Hero/>
     <Features/>
     <Pricing/>
     <Testimonials/>
     <CTA/>
     <Footer/>
    </div>
  );
}
