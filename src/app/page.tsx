"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import NavbarLayoutFloatingInline from '@/components/navbar/NavbarLayoutFloatingInline';
import FooterSimple from '@/components/sections/footer/FooterSimple';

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
            <NavbarLayoutFloatingInline
              navItems={[]}
              brandName="Sosa"
              button={{ text: "Contact" }}
            />
        </div>

        <div id="footer" data-section="footer" style={{ direction: "rtl" }}>
            <FooterSimple
              columns={[]}
              bottomLeftText="© 2025 مخبز سوسا. جميع الحقوق محفوظة."
              bottomRightText=""
            />
        </div>
      </ReactLenis>
    </ThemeProvider>
  );
}