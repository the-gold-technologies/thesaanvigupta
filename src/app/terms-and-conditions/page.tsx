import type { Metadata } from "next";
import { FileText } from "lucide-react";
import LegalPage, { type Clause } from "@/components/LegalPage";

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description:
    "Terms & Conditions for using thesaanvigupta.com and the astrology, Vastu, numerology and Prashna Kundali services of Aacharya Saanvi Gupta.",
  alternates: { canonical: "/terms-and-conditions" },
};

/** Taken from the terms on the previous thesaanvigupta.com site. */
const TERMS: Clause[] = [
  {
    title: "Acceptance of Terms",
    text: "By accessing or using this website, you agree to be bound by these Terms and Conditions, and you acknowledge that you have read, understood, and agree to comply with them. If you do not agree to these terms, please do not use this website.",
  },
  {
    title: "Services Offered",
    text: "We offer services related to Vastu, Numerology, Astrology and Prashna Kundali. These services are provided for personal insight purposes only.",
  },
  {
    title: "Age Restriction",
    text: "You must be at least 18 years of age to use our services and website. By using this website and services, you confirm that you are of legal age.",
  },
  {
    title: "Privacy and Data Collection",
    text: "Please review our Privacy Policy for details on how we collect, use, and protect your personal information.",
  },
  {
    title: "Intellectual Property",
    text: "All content on this website, including text, images, and trademarks, is protected by copyright and other intellectual property laws. You may not use, reproduce, or distribute any content from this website without prior written consent.",
  },
  {
    title: "Limitation of Liability",
    text: "In no event shall we be liable for any direct, indirect, incidental, special, or consequential damages arising out of or in any way connected with the use of this website or our services.",
  },
  {
    title: "Third-Party Links",
    text: "Our website may contain links to third-party websites or services. We are not responsible for the content or practices of these third-party sites.",
  },
  {
    title: "Changes to Terms",
    text: "We reserve the right to modify these Terms and Conditions at any time. It is your responsibility to regularly review these terms to stay informed of any updates.",
  },
];

export default function TermsPage() {
  return (
    <LegalPage
      title="Terms"
      highlight="& Conditions"
      sub="The terms for using this website and our consultation services."
      eyebrow="Using this website"
      Icon={FileText}
      clauses={TERMS}
      related={{ label: "Privacy Policy", href: "/privacy-policy" }}
    />
  );
}
