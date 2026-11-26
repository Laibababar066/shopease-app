import { ContactForm } from "@/components/contact-form";

export default function ContactPage() {
  return <div className="container contact-layout">
    <header className="page-intro"><p className="eyebrow">We are here to help</p><h1>Say hello.</h1><p>Questions about an order, a product, or anything else? Send us a note and we will get back to you.</p><div className="contact-note"><strong>Customer care</strong><span>Monday to Friday, 9am-5pm</span><span>hello@shopease.local</span></div></header>
    <ContactForm />
  </div>;
}