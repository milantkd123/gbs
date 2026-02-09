import React, { useEffect } from "react";
import Hero from "../components/content/Home/Hero.jsx";
import Category from "../components/content/Home/Category.jsx";
import BestSelling from "../components/content/Home/BestSelling.jsx";
import WhyChooseUs from "../components/content/Home/WhyChooseUs.jsx";
import TrustStats from "../components/content/Home/TrustStats.jsx";

const Home = () => {

  useEffect(() => {
    document.title = "Get Barcode Solutions";
  }, []);

  return (
    <div className="lg:mt-17.6 sm:mt-17 mt-21">
      <Hero />
      <Category />
      <BestSelling/>
      <WhyChooseUs/>
      <TrustStats/>
    </div>
  );
};

export default Home;
