import React from 'react';
import { HeroExperience } from '../components/home/HeroExperience';
import { CategoryShowcase } from '../components/home/CategoryShowcase';
import { FeaturedBooks } from '../components/home/FeaturedBooks';
import { BestsellingBooks } from '../components/home/BestsellingBooks';
import { SchoolEssentials } from '../components/home/SchoolEssentials';
import { StationeryStudio } from '../components/home/StationeryStudio';
import { ArtCreativity } from '../components/home/ArtCreativity';
import { PublishersBrands } from '../components/home/PublishersBrands';
import { EditorialJournal } from '../components/home/EditorialJournal';
import { NewsletterFinalCTA } from '../components/home/NewsletterFinalCTA';

export const HomePage: React.FC = () => {
  return (
    <div className="flex flex-col min-h-screen">
      {/* 1. Editorial Hero Experience */}
      <HeroExperience />

      {/* 2. Curated Category Showcase */}
      <CategoryShowcase />

      {/* 3. Featured Book Collections */}
      <FeaturedBooks />

      {/* 4. Bestselling Books */}
      <BestsellingBooks />

      {/* 5. School & Educational Essentials */}
      <SchoolEssentials />

      {/* 6. The Stationery Studio */}
      <StationeryStudio />

      {/* 7. Art & Creativity Corner */}
      <ArtCreativity />

      {/* 8. Featured Publishers & Brands */}
      <PublishersBrands />

      {/* 9. Editorial Journal / Reading Inspiration */}
      <EditorialJournal />

      {/* 10. Newsletter & Final CTA */}
      <NewsletterFinalCTA />
    </div>
  );
};
