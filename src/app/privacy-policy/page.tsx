import type { Metadata } from "next";
import { ShieldCheck } from "lucide-react";
import LegalPage, { type Clause } from "@/components/LegalPage";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "Privacy Policy for thesaanvigupta.com: how Aacharya Saanvi Gupta collects, uses and protects your information.",
  alternates: { canonical: "/privacy-policy" },
};

const PRIVACY: Clause[] = [
  {
    title: "Information Collection",
    text: "We may collect personal information such as your name, email address, and phone number when you voluntarily provide it through our website or during the booking process. We may also collect non-personal information, such as browsing history and cookies.",
  },
  {
    title: "Use of Information",
    text: "We use your personal information to provide you with our services, respond to your inquiries, and improve our website. We do not sell or rent your information to third parties.",
  },
  {
    title: "Data Security",
    text: "We take reasonable measures to protect your personal information from unauthorized access or disclosure. However, no data transmission over the internet is completely secure.",
  },
  {
    title: "Cookies",
    text: "We may use cookies to enhance your browsing experience. You can disable cookies in your browser settings if you prefer not to have them stored.",
  },
  {
    title: "Third-Party Services",
    text: "We may use third-party services to process payments or analyze website traffic. These services have their own privacy policies, and we are not responsible for their practices.",
  },
  {
    title: "Changes to Privacy Policy",
    text: "We reserve the right to modify this Privacy Policy at any time. We will notify you of any significant changes via our website.",
  },
];

export default function PrivacyPolicyPage() {
  return (
    <LegalPage
      title="Privacy Policy"
      sub="How we collect, use and protect your information."
      eyebrow="Your data"
      Icon={ShieldCheck}
      clauses={PRIVACY}
      related={{ label: "Terms & Conditions", href: "/terms-and-conditions" }}
    />
  );
}
