"use client"
import React from 'react';
import { StepsSection } from '@/components/Landing/ComoFunciona/comoFunciona';
import { HeroSection } from '@/components/Landing/Hero/heroPage';
import { CategoryHome } from '@/components/Landing/category/categoryhome';
import { LatestCourses } from '@/components/Landing/ultimosPosts/latest-courses';
import { LatestEvents } from '@/components/Landing/ultimosPosts/latest-events';

const Cards: React.FC = () => {
  return (
    <div className='overflow-hidden transition-all  text-white min-h-screen scroll-smooth'>
      <HeroSection />
      <StepsSection />
      <CategoryHome title="Escolha o que precisa" subtitle="" columns={5} background="light" />
      <section id="cursos">
      <LatestCourses />
      </section>
      <section id="eventos">
      <LatestEvents />
      </section>
    </div>
  );
};

export default Cards;
