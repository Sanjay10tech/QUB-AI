import type { Metadata } from "next";
import { LegalPage } from "@/components/legal/LegalPage";

export const metadata: Metadata = { title: "Privacy Policy | QUB AI", description: "How QUB AI handles information submitted through its website." };

export default function PrivacyPage() {
  return <LegalPage title="Privacy Policy" updated="December 11, 2026" intro="This policy explains how QUB AI handles information when you visit this website or send an enquiry. It describes the information involved, how it is used, and the choices available to you." sections={[
    { title: "Information you provide", paragraphs: ["The contact form may collect your name, work email, company name, selected budget range, and project message. Please do not include sensitive personal information in your enquiry.", "When you browse the site, your browser and hosting provider may process basic technical information such as IP address, device and browser details, and requested pages as part of delivering and protecting the website."] },
    { title: "How information is used", paragraphs: ["The contact endpoint validates form entries and returns an acknowledgement, but it is not configured to send, store, or forward enquiries. Do not rely on the form for a reply or include confidential information.", "The endpoint writes a short operational log containing a reference identifier, budget selection, and message length. It does not log the submitted name, email, company, or message text. The hosting environment may separately process technical request data; its handling depends on the hosting configuration."] },
    { title: "Sharing and retention", paragraphs: ["The contact endpoint does not retain or forward the submitted form fields. Operational logs may be subject to the hosting environment's logging and retention settings. No verified details about those settings are provided on this website."] },
    { title: "Security", paragraphs: ["Reasonable technical and organizational measures should be used to protect information handled through the website. No website or transmission method can be represented as completely secure."] },
    { title: "Your choices and requests", paragraphs: ["You may choose not to submit the contact form. The website does not provide a verified email or phone contact for privacy requests, and its contact form is not configured to deliver submissions."] },
    { title: "Changes to this policy", paragraphs: ["This policy may be updated as the website or its data practices change. The date above indicates the latest revision shown on this page."] },
  ]} />;
}
