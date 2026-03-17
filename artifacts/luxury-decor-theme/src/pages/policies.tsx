import { motion } from "framer-motion";

function PolicyLayout({ title, children }: { title: string, children: React.ReactNode }) {
  return (
    <div className="min-h-screen pt-32 pb-24 px-6">
      <motion.div 
        initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
        className="max-w-3xl mx-auto"
      >
        <h1 className="text-4xl font-light mb-12 pb-6 border-b border-border">{title}</h1>
        <div className="prose prose-neutral max-w-none font-light text-muted-foreground prose-headings:font-light prose-headings:text-foreground prose-a:text-primary">
          {children}
        </div>
      </motion.div>
    </div>
  );
}

export function PrivacyPolicy() {
  return (
    <PolicyLayout title="Privacy Policy">
      <p>Effective Date: January 1, 2024</p>
      <p>Dhatu Craft Exports ("we", "us", or "our") respects your privacy. This Privacy Policy outlines how we collect, use, disclose, and safeguard your information when you visit our website or make a purchase.</p>
      
      <h3>Information We Collect</h3>
      <p>We may collect personal information that you voluntarily provide to us when expressing an interest in obtaining information about us or our products, participating in activities on the Site, or otherwise contacting us. This includes names, phone numbers, email addresses, mailing addresses, billing addresses, and payment information.</p>
      
      <h3>How We Use Your Information</h3>
      <p>We use personal information collected via our Site for a variety of business purposes, including:</p>
      <ul>
        <li>To fulfill and manage your export orders, payments, returns, and exchanges.</li>
        <li>To deliver targeted advertising, coupons, newsletters, and other information regarding our premium collections.</li>
        <li>To respond to customer service requests and provide support.</li>
      </ul>

      <h3>Data Security</h3>
      <p>We implement commercially reasonable technical and organizational security measures designed to protect the security of any personal information we process. However, despite our safeguards, no internet transmission can be guaranteed to be 100% secure.</p>
    </PolicyLayout>
  );
}

export function TermsAndConditions() {
  return (
    <PolicyLayout title="Terms & Conditions">
      <p>Please read these Terms and Conditions carefully before using the Dhatu Craft Exports website.</p>
      
      <h3>Intellectual Property Rights</h3>
      <p>Unless otherwise indicated, the Site is our proprietary property and all source code, databases, functionality, software, website designs, audio, video, text, photographs, and graphics on the Site (collectively, the “Content”) and the trademarks, service marks, and logos contained therein are owned or controlled by us.</p>
      
      <h3>Handcrafted Nature</h3>
      <p>By purchasing from Dhatu, you acknowledge that our products are entirely handmade. Minor variations in size, color, patina, and finish are inherent to the traditional casting and forging processes and do not constitute a defect. These variations are the hallmark of authentic craftsmanship.</p>

      <h3>Pricing and Tariffs</h3>
      <p>All prices are listed in USD. For international shipments, the buyer is considered the importer of record and is entirely responsible for all local customs duties, import taxes, and brokerage fees applied by the destination country.</p>
    </PolicyLayout>
  );
}

export function RefundPolicy() {
  return (
    <PolicyLayout title="Refund & Cancellation Policy">
      <h3>Cancellations</h3>
      <p>Standard orders may be cancelled within 24 hours of placement for a full refund. Custom commissions require a 50% non-refundable deposit to begin the casting process and cannot be cancelled once production has commenced.</p>
      
      <h3>Returns & Refunds</h3>
      <p>We accept returns of standard collection items within 14 days of delivery. To be eligible for a return, your item must be in the same condition that you received it, unworn or unused, with tags, and in its original premium export packaging.</p>
      <p>To start a return, contact us at exports@dhatucraft.com. If accepted, you will be responsible for arranging and paying for return international shipping, which must include full insurance and tracking.</p>

      <h3>Damages in Transit</h3>
      <p>Please inspect your order upon reception. If an item arrives damaged despite our robust crating, you must notify us within 48 hours of delivery with photographic evidence of both the packaging and the damaged item to initiate an insurance claim and replacement process.</p>
    </PolicyLayout>
  );
}

export function ShippingPolicy() {
  return (
    <PolicyLayout title="International Shipping Policy">
      <h3>Processing Times</h3>
      <p>All in-stock artifacts are meticulously inspected, cleaned, and crated for export within 3-5 business days of order confirmation. Custom commissions have unique timelines communicated during the consultation phase (typically 4-8 weeks).</p>
      
      <h3>Shipping Carriers & Methods</h3>
      <p>We exclusively use premium express courier services (DHL Express, FedEx International, or specialized fine art logistics providers) to ensure the safe and rapid delivery of our metalwork.</p>
      
      <h3>Transit Times</h3>
      <ul>
        <li><strong>North America:</strong> 4-7 business days</li>
        <li><strong>Europe & UK:</strong> 5-8 business days</li>
        <li><strong>Middle East:</strong> 3-6 business days</li>
        <li><strong>Asia Pacific:</strong> 4-7 business days</li>
      </ul>

      <h3>Customs and Import Duties (DDU)</h3>
      <p>All international orders are shipped Delivered Duty Unpaid (DDU). This means the product prices displayed exclude all taxes and duties. As the recipient, you are liable for all import duties, customs and local sales taxes levied by the country you are shipping to; payment of these is necessary to release your order from customs on arrival.</p>
    </PolicyLayout>
  );
}
