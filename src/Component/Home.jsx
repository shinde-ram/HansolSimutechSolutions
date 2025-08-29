import React, { useState, useEffect } from 'react';
import Header from './Header';
import HeroHome from './HeroHome';
import OurServices from './OurServices';
import IndustriesWeServe from './IndustriesWeServe';
import Footer from './Footer';
import FAQ from './FAQ';
import ProjectForm from './ProjectForm';

export default function Home() {
  

  return (
   <>
   <div className=''>
      <HeroHome/>
      <OurServices/>
      <IndustriesWeServe/>
      <FAQ/>
      <ProjectForm/>
   </div>
   </>
  );
}