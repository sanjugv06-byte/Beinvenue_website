import Layout from "@/components/layout/Layout";
import Hero from "@/components/home/Hero";
import Highlights from "@/components/home/Highlights";
import RideTypes from "@/components/home/RideTypes";
import Reviews from "@/components/home/Reviews";
import CTASection from "@/components/home/CTASection";

const Index = () => {
  return (
    <Layout>
      <Hero />
      <Highlights />
      <RideTypes />
      <Reviews />
      <CTASection />
    </Layout>
  );
};

export default Index;
