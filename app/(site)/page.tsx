import HeroSection from "@/components/hero-section";
import NewArrivals from "@/components/new-arrivals";
import PromotionBanner from "@/components/promotion-banner";

export default function Home() {
  return (
    <main className='grid grid-cols-12 gap-y-10 mb-10'>
      <div className='col-span-12'>
        <HeroSection />
      </div>
      <div className='col-start-2 col-span-10'>
        <NewArrivals />
      </div>
      <div className='col-span-12'>
        <PromotionBanner />
      </div>
      <div className='col-start-2 col-span-10'>
        <NewArrivals />
      </div>
    </main>
  );
}
