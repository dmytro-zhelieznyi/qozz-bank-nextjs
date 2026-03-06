'use client';

import Hero from "@/components/layout/home/Hero";
import Features from "@/components/layout/home/Features";
import Pricing from "@/components/layout/home/Pricing";
import Faq from "@/components/layout/home/Faq";
import CTA from "@/components/layout/home/CTA";

export default function Home() {
    return (
        <>
            <Hero />
            <Features />
            <Pricing />
            <CTA />
            <Faq />
        </>
    )
}