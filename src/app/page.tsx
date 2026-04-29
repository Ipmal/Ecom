import TopBar from '@/components/TopBar';
import Header from '@/components/Header';
import HeroSlider from '@/components/HeroSlider';
import Marquee from '@/components/Marquee';
import BannersGrid from '@/components/BannersGrid';
import CategoriesSection from '@/components/CategoriesSection';
import ProductsSection from '@/components/ProductsSection';
import CtaBanner from '@/components/CtaBanner';
import BrandsSection from '@/components/BrandsSection';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <>
      <TopBar />
      <Header />
      <main>
        <HeroSlider />
        <Marquee />
        <BannersGrid />
        <CategoriesSection />
        <ProductsSection />
        <CtaBanner />
        <BrandsSection />
      </main>
      <Footer />
    </>
  );
}
