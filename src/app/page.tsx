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
        { name: "الرئيسية", id: "hero" },
        { name: "قصتنا", id: "about" },
        { name: "القائمة", id: "products" },
        { name: "تواصل معنا", id: "contact" },
      ]}
      brandName="Sosa"
    />
  </div>

  <div id="hero" data-section="hero">
      <HeroSplitDualMedia
      background={{ variant: "gradient-bars" }}
      title="حلويات مصنوعة يدوياً لكل مناسبة"
      description="في سوسا، نخبز السعادة في كل قطعة. من المعجنات الفاخرة إلى كعكات الاحتفالات المخصصة، اكتشف حلوياتك المفضلة."
      tag="طازجة يومياً"
      mediaItems={[
        { imageSrc: "http://img.b2bpic.net/free-photo/freshly-baked-bread-rustic-wooden-table-generated-by-ai_188544-26985.jpg", imageAlt: "مخبوزات" },
        { imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3DzaT9rzSUE8dqVm9V18In6b1NT/uploaded-1779288182823-5zy5yqm9.jpg", imageAlt: "خبز طازج" },
      ]}
      mediaAnimation="blur-reveal"
      rating={5}
      ratingText="محبوبة من قبل العملاء"
    />
  </div>

  <div id="about" data-section="about">
      <TextSplitAbout
      useInvertedBackground={true}
      title="قصتنا"
      description={[
        "انطلقت شركة Sosa من حب المكونات البسيطة والصادقة، ونمت من مطبخ منزلي إلى مخبز حيوي.",        "كل قطعة معجنات مصنوعة يدوياً، وكل كعكة تُخبز حسب الطلب، وكل وصفة هي جزء من تاريخنا."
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
        { id: "1", brand: "Sosa", name: "جاتوة ", price: "30EGP", rating: 5, reviewCount: "120", imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3DzaT9rzSUE8dqVm9V18In6b1NT/uploaded-1779288053095-1qq12a5r.jpg" },
        { id: "2", brand: "Sosa", name: "كعكة الشوكولاتة الفاخرة", price: "30 EGP", rating: 5, reviewCount: "85", imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3DzaT9rzSUE8dqVm9V18In6b1NT/uploaded-1779287905084-aa14drs7.jpg" },
        { id: "3", brand: "Sosa", name: "إكلير الفانيليا", price: "35EGP", rating: 4, reviewCount: "64", imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3DzaT9rzSUE8dqVm9V18In6b1NT/uploaded-1779287883492-47cnhdk0.jpg" },
      ]}
      title="قائمة منتجاتنا"
      description="اكتشف تشكيلتنا من الحلويات المصنوعة يدوياً، من الأصناف الكلاسيكية إلى التخصصات الموسمية."
    />
  </div>

  <div id="testimonials" data-section="testimonials">
      <TestimonialCardSix
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={true}
      testimonials={[
        { id: "1", name: "سارة ج.", handle: "@sarah-bakes", testimonial: "الكرواسون لا يُقاوم، هش ومصنوع ببراعة!", imageSrc: "http://img.b2bpic.net/free-photo/friends-talking-while-having-snack_23-2148148040.jpg" },
        { id: "2", name: "محمد ح.", handle: "@foodie-mike", testimonial: "كعكة الاحتفال كانت رائعة، شكراً سوسا!", imageSrc: "http://img.b2bpic.net/free-photo/smiling-middle-aged-woman-showing-ok-sign_1262-17571.jpg" },
      ]}
      title="آراء عملائنا"
      description="ماذا يقول عشاق الحلويات عن تجربتهم معنا."
    />
  </div>

  <div id="faq" data-section="faq" style={{ direction: "rtl" }}>
      <FaqSplitMedia
      textboxLayout="split"
      useInvertedBackground={false}
      faqs={[
        { id: "1", title: "هل توفرون خيارات نباتية أو خالية من الجلوتين؟", content: "نعم! نهتم بالاحتياجات الغذائية لعملائنا، تواصل معنا لمعرفة الخيارات المتاحة." },
        { id: "2", title: "كم المدة المطلوبة لطلب الكعك المخصص؟", content: "للطلبات العادية، يرجى الطلب قبل 48 ساعة. للمناسبات الكبيرة، يرجى التواصل معنا مسبقاً." },
      ]}
      imageSrc="https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3DzaT9rzSUE8dqVm9V18In6b1NT/uploaded-1779288283992-hukvzfyb.jpg"
      title="الأسئلة الشائعة"
      description="هل لديك استفسارات بخصوص المكونات أو الطلبات؟ نحن هنا للمساعدة."
      faqsAnimation="blur-reveal"
    />
  </div>

  <div id="metrics" data-section="metrics" style={{ direction: "rtl" }}>
      <MetricCardFourteen
      useInvertedBackground={true}
      title="لماذا سوسا؟"
      tag="التزامنا"
      metrics={[
        { id: "1", value: "100%", description: "صناعة يدوية يومية" },
        { id: "2", value: "50+", description: "وصفات فريدة" },
        { id: "3", value: "2k+", description: "عميل سعيد" },
      ]}
      metricsAnimation="slide-up"
    />
  </div>

  <div id="contact" data-section="contact" style={{ direction: "rtl" }}>
      <ContactCTA
      useInvertedBackground={false}
      background={{ variant: "plain" }}
      tag="تواصل معنا"
      title="جاهز لطلبك القادم؟"
      description="سواء كانت كعكة عيد ميلاد أو معجنات يومية، يسعدنا خدمتك."
      buttons={[
        { text: "اتصل بنا", href: "tel:555-1234" },
        { text: "أرسل بريداً", href: "mailto:hello@sosa.bakery" },
      ]}
    />
  </div>

  <div id="footer" data-section="footer" style={{ direction: "rtl" }}>
      <FooterCard
      logoText="             
Sosa "
      copyrightText="© 2025 مخبز سوسا. جميع الحقوق محفوظة."
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}