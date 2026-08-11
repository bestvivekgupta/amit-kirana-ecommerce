import HeroBanner from "../components/HeroBanner";
import CategorySection from "../components/CategorySection";
import BestSelling from "../components/BestSelling";
import TopTrending from "../components/TopTrending";

const Home = () => {
  return (
    <>
    <div className="bg-gray-100 min-h-screen">

      {/* Hero Banner */}
      <HeroBanner />

      {/* Categories */}
      <CategorySection />

      

      {/* Products */}
      <BestSelling />


      <TopTrending />

    </div>
    </>
  );
};

export default Home;