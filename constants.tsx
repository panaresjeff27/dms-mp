
import React from 'react';
import { Service, Category } from './types';
import { 
  Palette, 
  Globe, 
  Search, 
  Share2, 
  ShoppingBag,
  Zap,
  Target,
  Layout
} from 'lucide-react';

export const CATEGORIES: { id: Category; name: string; icon: React.ReactNode; color: string }[] = [
  { id: 'branding', name: 'Branding', icon: <Palette size={20} />, color: 'bg-indigo-100 text-indigo-700' },
  { id: 'website', name: 'Websites', icon: <Globe size={20} />, color: 'bg-blue-100 text-blue-700' },
  { id: 'seo', name: 'SEO', icon: <Search size={20} />, color: 'bg-emerald-100 text-emerald-700' },
  { id: 'social', name: 'Social Media', icon: <Share2 size={20} />, color: 'bg-rose-100 text-rose-700' },
  { id: 'merchandise', name: 'Merchandise', icon: <ShoppingBag size={20} />, color: 'bg-amber-100 text-amber-700' },
];

export const MOCK_SERVICES: Service[] = [
  {
    id: 'b1',
    name: 'Logo Design Package',
    description: 'Professional logo concepts with unlimited revisions.',
    fullDescription: 'Establish a strong visual identity with a custom-designed logo that resonates with your target audience. Our process includes deep discovery, competitive analysis, and multiple concepts.',
    price: '$499',
    priceValue: 499,
    category: 'branding',
    includes: ['3 Initial Concepts', 'Unlimited Revisions', 'Vector Source Files', 'Favicon Pack'],
    useCases: ['Startups needing a face', 'Rebranding existing businesses', 'Product launches'],
    image: 'https://picsum.photos/seed/logo/800/600'
  },
  {
    id: 'b2',
    name: 'Brand Identity Suite',
    description: 'Complete branding including typography and color palettes.',
    fullDescription: 'A comprehensive visual system that goes beyond just a logo. We define how your brand looks across all touchpoints.',
    price: '$1,299',
    priceValue: 1299,
    category: 'branding',
    includes: ['Core Logo', 'Primary/Secondary Palette', 'Typography Selection', 'Social Media Templates'],
    useCases: ['Scaling businesses', 'Cohesive marketing efforts'],
    image: 'https://picsum.photos/seed/brand/800/600'
  },
  {
    id: 'w1',
    name: 'Custom Landing Page',
    description: 'High-converting single page for your campaign.',
    fullDescription: 'Optimize your ad spend with a landing page designed specifically for conversions. We focus on CTA placement and mobile responsiveness.',
    price: '$750',
    priceValue: 750,
    category: 'website',
    includes: ['A/B Testing Ready', 'Mobile Optimization', 'Contact Form Integration', 'Analytics Setup'],
    useCases: ['PPC Campaigns', 'Lead Generation', 'App Launches'],
    image: 'https://picsum.photos/seed/web1/800/600'
  },
  {
    id: 'w2',
    name: 'Corporate Website Redesign',
    description: 'Modernize your online presence with a fresh design.',
    fullDescription: 'Complete overhaul of your existing website architecture, design, and content strategy to align with modern standards.',
    price: 'Custom Quote',
    category: 'website',
    includes: ['UX Strategy', 'Information Architecture', 'CMS Integration', 'Content Migration Support'],
    useCases: ['Legacy business modernization', 'Improving user engagement'],
    image: 'https://picsum.photos/seed/web2/800/600'
  },
  {
    id: 's1',
    name: 'Monthly SEO Management',
    description: 'Ongoing on-page and technical SEO optimizations.',
    fullDescription: 'Maintain and grow your organic rankings with consistent updates, technical fixes, and performance monitoring.',
    price: '$1,500 / mo',
    priceValue: 1500,
    category: 'seo',
    includes: ['Keyword Tracking', 'Technical Audits', 'Meta Tag Optimization', 'Competitor Analysis'],
    useCases: ['Consistent organic growth', 'Search dominance'],
    image: 'https://picsum.photos/seed/seo1/800/600'
  },
  {
    id: 'sm1',
    name: 'Social Ads Campaign',
    description: 'End-to-end management of Meta or LinkedIn ads.',
    fullDescription: 'Targeted advertising to drive traffic and sales. We handle the creative, the targeting, and the reporting.',
    price: '$900 + Ad Spend',
    priceValue: 900,
    category: 'social',
    includes: ['Ad Creative Design', 'Audience Segmentation', 'Weekly Reporting', 'Budget Optimization'],
    useCases: ['E-commerce sales', 'B2B lead acquisition'],
    image: 'https://picsum.photos/seed/sm1/800/600'
  },
  {
    id: 'm1',
    name: 'Premium Team T-Shirts',
    description: 'Custom branded high-quality cotton tees.',
    fullDescription: 'Turn your team into brand ambassadors with high-quality, comfortable branded apparel.',
    price: '$25 / unit',
    priceValue: 25,
    category: 'merchandise',
    includes: ['Screen Printing', 'Multiple Sizes', 'Logo Placement Assistance'],
    useCases: ['Company Events', 'Customer Swag', 'Team Uniforms'],
    image: 'https://picsum.photos/seed/m1/800/600'
  }
];
