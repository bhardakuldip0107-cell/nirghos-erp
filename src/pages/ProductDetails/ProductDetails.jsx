import React, { useEffect, useState } from 'react';
import { Navigate, useParams } from 'react-router-dom';
import ProductTemplate from '../../components/ProductTemplate/ProductTemplate';
import DemoModal from '../../components/common/DemoModal';
import { getProductBySlug } from '../../data/products';
import useIndustries from '../../hooks/useIndustries';
import { industryImages } from '../../data/industryImages';

const productHeroImages = {
  pos: '/sectors/trade-commerce.jpg',
  erp: '/sectors/industrial-manufacturing.jpg',
  accounting: '/sectors/accounting-erp.jpg',
  inventory: '/sectors/healthcare-life-sciences.jpg',
  crm: '/sectors/institutional-hospitality.jpg',
  omnichannel: '/sectors/services-technology.jpg'
};

export const ProductDetails = () => {
  const { industries: industriesData } = useIndustries();
  const { slug } = useParams();
  const [isDemoOpen, setIsDemoOpen] = useState(false);
  const product = getProductBySlug(slug);

  useEffect(() => {
    window.scrollTo({ top: 0 });
  }, [slug]);

  if (!product) return <Navigate to="/features" replace />;

  const openDemo = () => setIsDemoOpen(true);

  const cfg = {
    badge: 'Nirghos Core Suite',
    heroImage: productHeroImages[slug] || '/sectors/trade-commerce.jpg',
    productName: product.name,
    titleTop: product.titleTop,
    titleAccent: product.titleAccent,
    subtitle: product.subtitle,
    primary: { label: 'Schedule a Demo', onClick: openDemo },
    secondary: { label: 'Explore Features', to: '/features' },
    chips: product.chips,
    kpis: product.kpis,
    problemsTitle: `Common problems businesses face and how Nirghos ${product.name} solves them`,
    problems: product.problems,
    whyTitle: `Why Nirghos is the best ${product.name} software`,
    whySub: `The complete ${product.name.toLowerCase()} solution for your business challenges`,
    why: product.why,
    featuresTitle: product.featuresTitle,
    featuresSub: product.featuresSub,
    features: product.features,
    tour: product.tour,
    stats: product.stats,
    related: {
      title: `${product.name} for industries we serve`,
      subtitle: `Nirghos offers ${product.name.toLowerCase()} tailored for every business — from a single outlet to multi-city chains.`,
      items: product.industries
        .map((s) => industriesData.find((i) => i.slug === s))
        .filter(Boolean)
        .map((i) => ({ to: `/industries/${i.slug}`, name: i.name, desc: i.shortDesc, icon: i.icon, kicker: i.category, image: i.image || industryImages[i.slug] })),
      cta: { label: 'Discover Your Business Segment', to: '/industries' }
    },
    faqs: product.faqs
  };

  return (
    <>
      <ProductTemplate cfg={cfg} onBook={openDemo} />
      <DemoModal isOpen={isDemoOpen} onClose={() => setIsDemoOpen(false)} type="book-demo" />
    </>
  );
};

export default ProductDetails;
