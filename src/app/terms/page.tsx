import type { Metadata } from "next";
import { LegalPage } from "@/components/legal/LegalPage";

export const metadata: Metadata = { title: "Terms & Conditions | QUB AI", description: "Terms for using the QUB AI website." };

export default function TermsPage() {
  return <LegalPage title="Terms & Conditions" updated="December 11, 2026" intro="These terms apply to your use of the QUB AI website. By accessing the site, you agree to use it lawfully and in accordance with these terms." sections={[
    { title: "Website use", paragraphs: ["The website provides general information about QUB AI and its services. You may browse and use it for lawful purposes. Do not interfere with the site, attempt unauthorized access, or use it to transmit malicious or unlawful material."] },
    { title: "Enquiries and services", paragraphs: ["Submitting a contact form does not create a client, employment, partnership, or other contractual relationship. Any services are subject to a separate written agreement accepted by the relevant parties.", "Website descriptions and examples are general information. Scope, timing, fees, and deliverables for any engagement must be agreed separately."] },
    { title: "Intellectual property", paragraphs: ["Unless otherwise identified, website text, design, and materials are owned by or used by QUB AI. You may view and share links to public pages for personal or business reference. Reproduction, modification, or commercial reuse of site materials requires permission from the rights holder."] },
    { title: "Third-party services and links", paragraphs: ["The website may link to third-party sites or services. QUB AI does not control their content or practices, and your use of them is subject to their terms."] },
    { title: "Availability and limitations", paragraphs: ["The website is provided on an as-available basis. To the extent permitted by applicable law, QUB AI disclaims warranties relating to uninterrupted availability, accuracy, or fitness of general website content. Nothing in these terms limits rights or remedies that cannot lawfully be excluded.", "To the extent permitted by applicable law, QUB AI is not responsible for indirect or consequential loss arising from use of the website. These terms do not exclude liability that cannot be excluded under applicable law."] },
    { title: "Changes and governing requirements", paragraphs: ["These terms may be updated by revising this page and its date. Applicable law and any dispute process for a specific service engagement should be set out in the relevant written agreement; these website terms do not invent a jurisdiction or venue."] },
  ]} />;
}
