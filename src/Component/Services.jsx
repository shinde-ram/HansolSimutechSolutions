import React, { useState, useEffect } from 'react';
import {CheckCircle, Star,Award,Users,
  Shield,
  Target,
  Cog,
  Gauge,
  Wrench,
  Lightbulb,
  BarChart3,
  Settings,
  Car,
  Plane,
  Factory,
  Zap ,
  Building,
  Cpu,
  Phone,
  Mail,
  Calendar,
  ArrowRight,
  Play,
  ChevronRight,
  ChevronDown,
  ChevronUp,
  Plus,
  Minus
} from 'lucide-react';
import OurServices from './OurServices';
import IndustriesWeServe from './IndustriesWeServe';
import HeroServices from './HeroServices';
import TypeServices from './TypeServices';
import ProcessServices from './ProcessServices';
import SuccessServices from './SuccessServices';
import FAQ from './FAQ';
import ProjectForm from './ProjectForm';

const Services = () => {
  

  return (
    <div className="min-h-screen bg-white">
      
      <HeroServices/> 
      <TypeServices/>
      <ProcessServices/>
      <OurServices/>
      <IndustriesWeServe/>
      <SuccessServices/>
      <FAQ/>
      <ProjectForm/>
    </div>
  );
};

export default Services;