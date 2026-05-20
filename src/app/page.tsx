"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import ContactCTA from '@/components/sections/contact/ContactCTA';
import FaqSplitMedia from '@/components/sections/faq/FaqSplitMedia';
import FooterCard from '@/components/sections/footer/FooterCard';
import HeroSplitDualMedia from '@/components/sections/hero/HeroSplitDualMedia';
import MetricCardFourteen from '@/components/sections/metrics/MetricCardFourteen';
import NavbarLayoutFloatingOverlay from '@/components/navbar/NavbarLayoutFloatingOverlay/NavbarLayoutFloatingOverlay';
import ProductCardTwo from '@/components/sections/product/ProductCardTwo';
import TestimonialCardSix from '@/components/sections/testimonial/TestimonialCardSix';
import TextSplitAbout from '@/components/sections/about/TextSplitAbout';

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="bounce-effect"
        defaultTextAnimation="reveal-blur"
        borderRadius="soft"
        contentWidth="mediumLarge"
        sizing="largeSmallSizeLargeTitles"
        background="fluid"
        cardStyle="soft-shadow"
        primaryButtonStyle="diagonal-gradient"
        secondaryButtonStyle="radial-glow"
        headingFontWeight="medium"
    >
      <ReactLenis root>
  <div id="nav" data-section="nav">
      <NavbarLayoutFloatingOverlay
      navItems={[
        {
          name: "Home",
          id: "hero",
        },
        {
          name: "Our Story",
          id: "about",
        },
        {
          name: "Menu",
          id: "products",
        },
        {
          name: "Contact",
          id: "contact",
        },
      ]}
      brandName="Sosa"
    />
  </div>

  <div id="hero" data-section="hero">
      <HeroSplitDualMedia
      background={{
        variant: "gradient-bars",
      }}
      title="Handcrafted Sweets for Every Occasion"
      description="At Sosa, we bake happiness into every bite. From artisanal pastries to custom celebration cakes, discover your new favorite treat."
      tag="Daily Freshness"
      mediaItems={[
        {
          imageSrc: "http://img.b2bpic.net/free-photo/freshly-baked-bread-rustic-wooden-table-generated-by-ai_188544-26985.jpg",
          imageAlt: "Bakery interior",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/medium-shot-woman-working-bakery_23-2150273143.jpg",
          imageAlt: "Fresh bread",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/white-cheese-bread-with-eggs_140725-3991.jpg",
          imageAlt: "White cheese and bread with eggs",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/front-view-sliced-bread-with-brown-sugar-cubes_23-2148695488.jpg",
          imageAlt: "Front view sliced bread with brown sugar cubes",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/view-delicious-baked-bread-pastry-shop_23-2150379538.jpg",
          imageAlt: "View of delicious baked bread in the pastry shop",
        },
      ]}
      mediaAnimation="blur-reveal"
      rating={5}
      ratingText="Loved by locals"
    />
  </div>

  <div id="about" data-section="about">
      <TextSplitAbout
      useInvertedBackground={true}
      title="Our Story"
      description={[
        "Founded on a love for simple, honest ingredients, Sosa has grown from a home kitchen experiment to your neighborhood bakery.",
        "Every pastry is crafted by hand, every cake baked to order, and every recipe is a piece of our history.",
      ]}
    />
  </div>

  <div id="products" data-section="products">
      <ProductCardTwo
      animationType="slide-up"
      textboxLayout="default"
      gridVariant="three-columns-all-equal-width"
      useInvertedBackground={false}
      products={[
        {
          id: "1",
          brand: "Sosa",
          name: "Classic Croissant",
          price: "$4.50",
          rating: 5,
          reviewCount: "120",
          imageSrc: "http://img.b2bpic.net/free-photo/delicious-croissant-arrangement_23-2148531596.jpg",
        },
        {
          id: "2",
          brand: "Sosa",
          name: "Signature Chocolate Cake",
          price: "$45.00",
          rating: 5,
          reviewCount: "85",
          imageSrc: "http://img.b2bpic.net/free-photo/close-up-cake-slice-plate-with-golden-fork_23-2148579293.jpg",
        },
        {
          id: "3",
          brand: "Sosa",
          name: "Vanilla Cream Puffs",
          price: "$3.75",
          rating: 4,
          reviewCount: "64",
          imageSrc: "http://img.b2bpic.net/free-photo/freshly-baked-homemade-bread-cut-into-pieces_166373-794.jpg",
        },
        {
          id: "4",
          brand: "Sosa",
          name: "Decorated Cookies",
          price: "$12.00",
          rating: 5,
          reviewCount: "42",
          imageSrc: "http://img.b2bpic.net/free-photo/close-up-hands-holding-tray-with-dessert_23-2149192065.jpg",
        },
        {
          id: "5",
          brand: "Sosa",
          name: "Fruit Tart",
          price: "$6.00",
          rating: 5,
          reviewCount: "39",
          imageSrc: "http://img.b2bpic.net/free-photo/top-view-black-tray-brown-rice-flour-eggs-ice-background_140725-160084.jpg",
        },
        {
          id: "6",
          brand: "Sosa",
          name: "Macaron Box",
          price: "$18.00",
          rating: 5,
          reviewCount: "92",
          imageSrc: "http://img.b2bpic.net/free-photo/dessert-restaurant-table_7939-3169.jpg",
        },
      ]}
      title="Our Menu"
      description="From classic favorites to seasonal specialties, explore our selection of handcrafted sweets."
    />
  </div>

  <div id="testimonials" data-section="testimonials">
      <TestimonialCardSix
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={true}
      testimonials={[
        {
          id: "1",
          name: "Sarah J.",
          handle: "@sarah-bakes",
          testimonial: "The croissants are divine, truly buttery and perfectly flaky!",
          imageSrc: "http://img.b2bpic.net/free-photo/friends-talking-while-having-snack_23-2148148040.jpg",
        },
        {
          id: "2",
          name: "Michael C.",
          handle: "@foodie-mike",
          testimonial: "Sosa's custom cakes saved my anniversary. Absolutely beautiful work.",
          imageSrc: "http://img.b2bpic.net/free-photo/smiling-middle-aged-woman-showing-ok-sign_1262-17571.jpg",
        },
        {
          id: "3",
          name: "Elena R.",
          handle: "@elena-eats",
          testimonial: "Everything here is handcrafted with such care. Highly recommended.",
          imageSrc: "http://img.b2bpic.net/free-photo/front-view-young-female-holding-basket-with-chips-smiling-blue-surface_140725-69513.jpg",
        },
        {
          id: "4",
          name: "David K.",
          handle: "@david-sweets",
          testimonial: "My kids love their cookies. The freshest treats in town.",
          imageSrc: "http://img.b2bpic.net/free-photo/young-stylish-woman-casual-peach-sweater-isolated-green-olive-wall-with-pink-donut-happy-copy-space_343596-5197.jpg",
        },
        {
          id: "5",
          name: "Linda M.",
          handle: "@linda-cake-lover",
          testimonial: "Quality is top notch. The flavors are always so balanced.",
          imageSrc: "http://img.b2bpic.net/free-photo/portrait-waitress-holding-tray-muffins-counter_107420-12318.jpg",
        },
      ]}
      title="What Our Bakers Love Hearing"
      description="Hear from the happy sweet-seekers who visit us daily."
    />
  </div>

  <div id="faq" data-section="faq">
      <FaqSplitMedia
      textboxLayout="split"
      useInvertedBackground={false}
      faqs={[
        {
          id: "1",
          title: "Do you offer vegan or gluten-free options?",
          content: "Yes! We take dietary needs seriously. Please ask us about our current vegan and gluten-free selection.",
        },
        {
          id: "2",
          title: "How far in advance should I order custom cakes?",
          content: "For standard orders, a 48-hour notice is appreciated. For large events, please reach out as early as possible.",
        },
        {
          id: "3",
          title: "Do you deliver?",
          content: "We offer local delivery for large orders. Contact us to check availability for your area.",
        },
      ]}
      imageSrc="http://img.b2bpic.net/free-photo/bakery-with-window-that-has-word-bread-it_188544-16068.jpg"
      title="Common Questions"
      description="Curious about ingredients or custom orders? We're here to help."
      faqsAnimation="blur-reveal"
    />
  </div>

  <div id="metrics" data-section="metrics">
      <MetricCardFourteen
      useInvertedBackground={true}
      title="Why Sosa?"
      tag="Our Commitment"
      metrics={[
        {
          id: "1",
          value: "100%",
          description: "Handcrafted Daily",
        },
        {
          id: "2",
          value: "50+",
          description: "Unique Recipes",
        },
        {
          id: "3",
          value: "2k+",
          description: "Happy Customers",
        },
      ]}
      metricsAnimation="slide-up"
    />
  </div>

  <div id="contact" data-section="contact">
      <ContactCTA
      useInvertedBackground={false}
      background={{
        variant: "plain",
      }}
      tag="Get in Touch"
      title="Ready to place an order?"
      description="Whether it's a birthday cake or a daily pastry run, we'd love to hear from you."
      buttons={[
        {
          text: "Call Us",
          href: "tel:555-1234",
        },
        {
          text: "Email Us",
          href: "mailto:hello@sosa.bakery",
        },
      ]}
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterCard
      logoText="Sosa Bakery"
      copyrightText="© 2025 Sosa Bakery. All rights reserved."
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
