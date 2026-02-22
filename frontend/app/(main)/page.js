import AiToolsForSaleSection from "@/components/Sections/AiToolForSale/AiToolsForSaleSection";
import AllAiTools from "@/components/Sections/AllAiTools/AllAiTools";
import BestAiToolsSection from "@/components/Sections/BestAiTools/BestAiToolsSection";
import Hero from "@/components/Sections/HeroSection/Hero";
import InfobarSection from "@/components/Sections/InfoBarSection/InfobarSection";
import JustlunchSection from "@/components/Sections/JustLunchSection/JustlunchSection";
import MostSaveAi from "@/components/Sections/MostSsaveAi/MostSaveAi";
import MostView from "@/components/Sections/MostViewAITools/MostView";
import NewsLetter from "@/components/Sections/NewsLetter/NewsLetter";
import SpotlightCards from "@/components/Sections/SpotlightSection/SpotlightSection";
import SwiperSection from "@/components/Swiper/SwiperSection";
import React from "react";

export const dynamic = "force-dynamic";

const page = () => {
  return (
    <div className="bg-[#0A0E1A] overflow-hidden ">
      <Hero />
      <SwiperSection />
      <div className=" max-w-7xl mx-auto">
        <InfobarSection />
        <SpotlightCards />  
        {/**<AiToolsForSaleSection /> */}

        <BestAiToolsSection />
        <JustlunchSection />
        <NewsLetter />
        <MostSaveAi />
        <MostView />
        <AllAiTools />
      </div>
    </div>
  );
};

export default page;
