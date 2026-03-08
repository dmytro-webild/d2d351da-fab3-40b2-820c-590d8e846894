"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import NavbarLayoutFloatingInline from "@/components/navbar/NavbarLayoutFloatingInline";
import HeroSplitKpi from "@/components/sections/hero/HeroSplitKpi";
import TextSplitAbout from "@/components/sections/about/TextSplitAbout";
import FeatureCardSix from "@/components/sections/feature/FeatureCardSix";
import ProductCardFour from "@/components/sections/product/ProductCardFour";
import TestimonialCardFifteen from "@/components/sections/testimonial/TestimonialCardFifteen";
import ContactCenter from "@/components/sections/contact/ContactCenter";
import FooterBaseCard from "@/components/sections/footer/FooterBaseCard";
import { CheckCircle, Sparkles, Home, Award, Phone } from "lucide-react";

export default function ShriBRAssociates() {
  return (
    <ThemeProvider
      defaultButtonVariant="elastic-effect"
      defaultTextAnimation="background-highlight"
      borderRadius="pill"
      contentWidth="small"
      sizing="largeSmall"
      background="none"
      cardStyle="soft-shadow"
      primaryButtonStyle="flat"
      secondaryButtonStyle="radial-glow"
      headingFontWeight="light"
    >
      <div id="nav" data-section="nav">
        <NavbarLayoutFloatingInline
          brandName="SHRI ASSOCIATES"
          navItems={[
            { name: "Home", id: "hero" },
            { name: "Properties", id: "properties" },
            { name: "Services", id: "services" },
            { name: "About", id: "about" },
            { name: "Contact", id: "contact" },
          ]}
          button={{
            text: "WhatsApp Inquiry",            href: "https://wa.me/918929710580"}}
          animateOnLoad={true}
        />
      </div>

      <div id="hero" data-section="hero">
        <HeroSplitKpi
          title="Find Your Perfect Property in Rohini, Delhi"
          description="Buy, Sell, Rent, or Invest in the best residential and commercial properties with SHRI ASSOCIATES. Trusted property dealer with years of local market expertise."
          background={{ variant: "plain" }}
          kpis={[
            { value: "500+", label: "Properties Sold" },
            { value: "15+", label: "Years Experience" },
            { value: "2000+", label: "Happy Clients" },
          ]}
          enableKpiAnimation={true}
          buttons={[
            { text: "View Properties", href: "#properties" },
            { text: "Contact Us", href: "#contact" },
          ]}
          mediaAnimation="slide-up"
          imageSrc="http://img.b2bpic.net/free-photo/sunny-urban-landscape_23-2149504780.jpg"
          imageAlt="Luxury property in Rohini, Delhi"
          imagePosition="right"
          tag="Trusted Property Dealer"
          tagIcon={CheckCircle}
          tagAnimation="slide-up"
          buttonAnimation="slide-up"
        />
      </div>

      <div id="about" data-section="about">
        <TextSplitAbout
          title="About SHRI ASSOCIATES"
          description={[
            "SHRI ASSOCIATES is a trusted real estate agency in Rohini, Delhi, specializing in renting, buying, selling, and property collaboration. With years of local market experience, we help clients find the perfect residential or commercial property within their budget.",            "Our goal is to provide transparent deals, expert guidance, and a smooth property experience for every client. We understand that buying or selling a property is a significant decision, which is why we're committed to guiding you through every step with professionalism and integrity."]}
          buttons={[{ text: "Learn More", href: "#contact" }]}
          buttonAnimation="slide-up"
          showBorder={true}
          useInvertedBackground={false}
        />
      </div>

      <div id="services" data-section="services">
        <FeatureCardSix
          title="Our Services"
          description="Comprehensive real estate solutions tailored to your needs"
          tag="What We Offer"
          tagIcon={Sparkles}
          tagAnimation="slide-up"
          textboxLayout="default"
          useInvertedBackground={false}
          features={[
            {
              id: 1,
              title: "Property Buying Assistance",              description: "Expert guidance to find and purchase your dream residential or commercial property with transparent negotiations.",              imageSrc: "http://img.b2bpic.net/free-photo/business-partners-using-laptop-discussing-project_74855-8824.jpg"},
            {
              id: 2,
              title: "Property Selling Support",              description: "Maximize your property value with our professional marketing and buyer matching services.",              imageSrc: "http://img.b2bpic.net/free-photo/lifestyle-people-office_23-2149173710.jpg"},
            {
              id: 3,
              title: "Rental Properties",              description: "Explore a wide range of rental options for residential and commercial spaces across Rohini.",              imageSrc: "http://img.b2bpic.net/free-photo/happy-black-real-estate-agent-elbow-bumping-with-her-client-meeting_637285-8874.jpg"},
            {
              id: 4,
              title: "Property Investment Consultation",              description: "Strategic investment advice to help you build wealth through smart property investments.",              imageSrc: "http://img.b2bpic.net/free-photo/insurance-agent-having-meeting-with-couple-offering-them-sign-agreement-office_637285-6904.jpg"},
          ]}
          buttonAnimation="slide-up"
        />
      </div>

      <div id="properties" data-section="properties">
        <ProductCardFour
          title="Featured Properties"
          description="Explore our latest premium properties available in Rohini, Delhi"
          tag="Available Now"
          tagIcon={Home}
          tagAnimation="slide-up"
          textboxLayout="default"
          useInvertedBackground={false}
          gridVariant="three-columns-all-equal-width"
          animationType="slide-up"
          carouselMode="buttons"
          products={[
            {
              id: "1",              name: "3BHK Builder Floor",              price: "₹95 Lakhs",              variant: "Rohini, Sector 3G - Ready to Move",              imageSrc: "http://img.b2bpic.net/free-photo/modern-styled-small-entryway_23-2150713055.jpg",              imageAlt: "3BHK Builder Floor in Rohini"},
            {
              id: "2",              name: "2BHK Apartment for Rent",              price: "₹18,000/month",              variant: "Rohini - Fully Furnished",              imageSrc: "http://img.b2bpic.net/free-photo/cafe-with-coffee-tables-cosy-sofas-plants-shelves_140725-7785.jpg",              imageAlt: "2BHK Apartment for Rent"},
            {
              id: "3",              name: "Commercial Shop Space",              price: "₹40 Lakhs",              variant: "Rohini Market - Prime Location",              imageSrc: "http://img.b2bpic.net/free-photo/casual-dressed-woman-shopping_23-2147652129.jpg",              imageAlt: "Commercial Shop Space"},
            {
              id: "4",              name: "1BHK Apartment",              price: "₹55 Lakhs",              variant: "Rohini, Sector 7 - Modern Complex",              imageSrc: "http://img.b2bpic.net/free-photo/sweet-home_1098-16153.jpg",              imageAlt: "1BHK Apartment"},
            {
              id: "5",              name: "Residential Plot",              price: "₹28 Lakhs",              variant: "Rohini Sector 24 - Corner Plot",              imageSrc: "http://img.b2bpic.net/free-photo/drone-view-landscape-near-teddy-bear-woods-weymouth-dorset_181624-15885.jpg",              imageAlt: "Residential Plot"},
          ]}
          buttonAnimation="slide-up"
        />
      </div>

      <div id="why-choose-us" data-section="why-choose-us">
        <FeatureCardSix
          title="Why Choose SHRI ASSOCIATES"
          description="Benefits that set us apart in the real estate market"
          tag="Our Advantages"
          tagIcon={Award}
          tagAnimation="slide-up"
          textboxLayout="default"
          useInvertedBackground={true}
          features={[
            {
              id: 1,
              title: "Trusted Local Experts",              description: "Decades of experience in Rohini's real estate market with deep local knowledge and connections.",              imageSrc: "http://img.b2bpic.net/free-photo/front-view-smiley-coworkers-posing_23-2149622896.jpg"},
            {
              id: 2,
              title: "Transparent Deals",              description: "Complete transparency in all transactions with clear documentation and honest communication.",              imageSrc: "http://img.b2bpic.net/free-photo/concentrated-thoughtful-business-colleagues-standing-near-table-analyzing-documents_1262-12289.jpg"},
            {
              id: 3,
              title: "Budget-Friendly Options",              description: "Properties across all price ranges to match your budget and investment goals.",              imageSrc: "http://img.b2bpic.net/free-photo/pressing-economy-investment-calculation-business-holding_1428-616.jpg"},
            {
              id: 4,
              title: "End-to-End Support",              description: "Comprehensive assistance from property search to legal documentation and handover.",              imageSrc: "http://img.b2bpic.net/free-photo/young-beautiful-female-support-phone-operator-speaking-consulting-office_176420-955.jpg"},
          ]}
          buttonAnimation="slide-up"
        />
      </div>

      <div id="testimonials" data-section="testimonials">
        <TestimonialCardFifteen
          testimonial="Great service, amazing people. Help at every step is provided. SHRI ASSOCIATES made the entire process smooth and hassle-free."
          rating={5}
          author="Tanisha Kumar"
          avatars={[
            {
              src: "http://img.b2bpic.net/free-photo/smiling-businessman-face-portrait-wearing-suit_53876-148135.jpg",              alt: "Tanisha Kumar"},
            {
              src: "http://img.b2bpic.net/free-photo/beautiful-woman-holding-book-close-up_23-2148396302.jpg",              alt: "Customer 2"},
            {
              src: "http://img.b2bpic.net/free-photo/portrait-young-business-lady_1163-3171.jpg",              alt: "Customer 3"},
            {
              src: "http://img.b2bpic.net/free-photo/close-up-smiley-man-talking-phone_23-2148230757.jpg",              alt: "Customer 4"},
            {
              src: "http://img.b2bpic.net/free-photo/portrait-young-smiling-woman-looking-camera_23-2148187139.jpg",              alt: "Customer 5"},
            {
              src: "http://img.b2bpic.net/free-photo/closeup-satisfied-bearded-guy-white-shirt-showing-thumbs-up-approval-like-agree-positiv_1258-113283.jpg",              alt: "Customer 6"},
          ]}
          ratingAnimation="slide-up"
          avatarsAnimation="slide-up"
          useInvertedBackground={false}
        />
      </div>

      <div id="contact" data-section="contact">
        <ContactCenter
          tag="Get In Touch"
          title="Ready to Find Your Perfect Property?"
          description="Contact SHRI ASSOCIATES today. Our team is ready to help you with your property needs. Call, WhatsApp, or visit us at our office in Rohini."
          tagIcon={Phone}
          tagAnimation="slide-up"
          background={{ variant: "plain" }}
          useInvertedBackground={false}
          inputPlaceholder="Enter your email"
          buttonText="Get in Touch"
          termsText="We respect your privacy. Your inquiry will be handled with confidentiality."
        />
      </div>

      <div id="footer" data-section="footer">
        <FooterBaseCard
          logoText="SHRI ASSOCIATES"
          columns={[
            {
              title: "Quick Links",              items: [
                { label: "Home", href: "#hero" },
                { label: "Properties", href: "#properties" },
                { label: "Services", href: "#services" },
                { label: "About", href: "#about" },
              ],
            },
            {
              title: "Services",              items: [
                { label: "Buy Property", href: "#properties" },
                { label: "Sell Property", href: "#services" },
                { label: "Rent Property", href: "#properties" },
                { label: "Investment Advice", href: "#services" },
              ],
            },
            {
              title: "Contact Info",              items: [
                { label: "Phone: +91 89297 10580", href: "tel:+918929710580" },
                {
                  label: "WhatsApp: +91 89297 10580",                  href: "https://wa.me/918929710580"},
                {
                  label: "Email: contact@shriassociates.com",                  href: "mailto:contact@shriassociates.com"},
                {
                  label: "Address: G-30/344, Sector 3G, Rohini, Delhi 110085",                  href: "#"},
              ],
            },
            {
              title: "Follow Us",              items: [
                { label: "Facebook", href: "https://facebook.com" },
                { label: "Instagram", href: "https://instagram.com" },
                { label: "WhatsApp", href: "https://wa.me/918929710580" },
                { label: "LinkedIn", href: "https://linkedin.com" },
              ],
            },
          ]}
          copyrightText="© 2025 SHRI ASSOCIATES | Trusted Property Dealer in Rohini, Delhi. All rights reserved."
        />
      </div>
    </ThemeProvider>
  );
}
