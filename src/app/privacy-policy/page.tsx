import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Privacy Policy | TUMU",
  description: "TUMU Privacy Policy - How we collect, use, store and protect your personal information.",
};

export default function PrivacyPolicyPage() {
  return (
    <main className="min-h-screen bg-[#FAF4E7] flex flex-col selection:bg-[#DB3E59] selection:text-white font-sans">
      <Header />

      <section className="w-full max-w-[960px] mx-auto px-6 sm:px-10 pt-32 sm:pt-36 pb-20">
        <span className="font-heading font-black text-sm uppercase tracking-[0.2em] text-[#DB3E59] block mb-3">
          LEGAL
        </span>
        <h1 className="text-4xl sm:text-5xl font-black uppercase tracking-tight text-[#162B3A] mb-3">
          PRIVACY POLICY
        </h1>
        <p className="text-sm font-bold text-[#162B3A]/60 mb-10">
          Last updated: 3 DEC 2026
        </p>

        <div className="bg-white rounded-3xl p-6 sm:p-10 border border-[#162B3A]/10 shadow-sm space-y-6 text-[#162B3A]/85 text-sm sm:text-base leading-relaxed">
          <p>
            At TUMU, we respect your privacy and are committed to protecting your personal information. This Privacy Policy explains how we collect, use, store and protect information when you visit our website or communicate with us.
          </p>
          <p className="font-semibold text-[#162B3A]">
            TUMU&apos;s website is operated by Starhub Food Works Pvt Ltd India &amp; TUMU food stuff Trading LLC UAE.
          </p>

          <div>
            <h2 className="text-lg font-black uppercase text-[#162B3A] mb-2">1. Information We Collect</h2>
            <p className="mb-2">We may collect the following information:</p>
            <ul className="list-disc pl-5 space-y-1">
              <li>Name, email address and telephone number.</li>
              <li>Country and location information.</li>
              <li>Company details and business information.</li>
              <li>Franchise, partnership and catering enquiries.</li>
              <li>Information voluntarily provided through our contact forms or communications.</li>
              <li>IP address, browser type, device information and website usage data.</li>
            </ul>
          </div>

          <div>
            <h2 className="text-lg font-black uppercase text-[#162B3A] mb-2">2. How We Use Your Information</h2>
            <p className="mb-2">We use your information to:</p>
            <ul className="list-disc pl-5 space-y-1">
              <li>Respond to enquiries and provide customer support.</li>
              <li>Process franchise, partnership and catering requests.</li>
              <li>Communicate relevant information about our products and services.</li>
              <li>Improve our website and overall user experience.</li>
              <li>Send promotional communications where appropriate consent has been obtained.</li>
              <li>Comply with applicable legal and regulatory obligations.</li>
            </ul>
          </div>

          <div>
            <h2 className="text-lg font-black uppercase text-[#162B3A] mb-2">3. Cookies and Analytics</h2>
            <p>
              Our website may use cookies and similar technologies to enhance functionality, analyse website traffic and improve the browsing experience. You can manage your cookie preferences through your browser settings or our website&apos;s cookie preference controls, where available.
            </p>
          </div>

          <div>
            <h2 className="text-lg font-black uppercase text-[#162B3A] mb-2">4. Sharing of Information</h2>
            <p>
              TUMU does not sell or rent your personal information. We may share relevant information with authorised franchise partners, business partners, technology providers and professional service providers where necessary to fulfil your requests, operate our website or comply with legal obligations.
            </p>
          </div>

          <div>
            <h2 className="text-lg font-black uppercase text-[#162B3A] mb-2">5. International Data Transfers</h2>
            <p>
              As TUMU develops its international presence, your information may be processed or stored in countries other than your country of residence. Such transfers will be handled in accordance with applicable data protection laws and appropriate safeguards.
            </p>
          </div>

          <div>
            <h2 className="text-lg font-black uppercase text-[#162B3A] mb-2">6. Data Security and Retention</h2>
            <p>
              We implement reasonable technical and organisational measures to protect personal information against unauthorised access, misuse, loss or disclosure. Personal information is retained only for as long as necessary to fulfil the purposes for which it was collected or as required by applicable law.
            </p>
          </div>

          <div>
            <h2 className="text-lg font-black uppercase text-[#162B3A] mb-2">7. Your Privacy Rights</h2>
            <p className="mb-2">Depending on the applicable laws in your country, you may have the right to:</p>
            <ul className="list-disc pl-5 space-y-1">
              <li>Access your personal information.</li>
              <li>Correct or update inaccurate information.</li>
              <li>Request the deletion of your personal information.</li>
              <li>Withdraw previously provided consent.</li>
              <li>Opt out of marketing communications.</li>
              <li>Raise a privacy-related complaint with us or the relevant regulatory authority.</li>
            </ul>
            <p className="mt-2">You may exercise these rights by contacting us using the details provided below.</p>
          </div>

          <div>
            <h2 className="text-lg font-black uppercase text-[#162B3A] mb-2">8. Third-Party Links</h2>
            <p>
              Our website may contain links to external websites, social media platforms and third-party services. TUMU is not responsible for the privacy practices or content of these external platforms.
            </p>
          </div>

          <div>
            <h2 className="text-lg font-black uppercase text-[#162B3A] mb-2">9. Children&apos;s Privacy</h2>
            <p>
              Our website is not intended to collect personal information from children without appropriate parental or guardian consent, where required by applicable law.
            </p>
          </div>

          <div>
            <h2 className="text-lg font-black uppercase text-[#162B3A] mb-2">10. Changes to This Privacy Policy</h2>
            <p>
              TUMU may update this Privacy Policy periodically to reflect changes in our business operations, website functionality or applicable legal requirements. Any updates will be published on this page with the revised date.
            </p>
          </div>

          <div>
            <h2 className="text-lg font-black uppercase text-[#162B3A] mb-2">11. Contact Us</h2>
            <p className="mb-3">
              For questions, concerns or requests regarding this Privacy Policy or the handling of your personal information, please contact:
            </p>
            <div className="p-5 rounded-2xl bg-[#FAF4E7] border border-[#162B3A]/10 space-y-2 text-sm">
              <p className="font-black text-[#162B3A]">TUMU</p>
              <p><strong>Registered Company:</strong> Starhub Food Works Pvt Ltd India &amp; TUMU food stuff Trading LLC UAE</p>
              <p><strong>Email:</strong> <a href="mailto:franchise@tumuglobal.com" className="text-[#DB3E59] font-bold hover:underline">franchise@tumuglobal.com</a></p>
              <p className="pt-2 font-bold text-[#162B3A]">Registered Address</p>
              <p>Starhub Food Works Pvt Ltd, No.1, BC, 212, East of NGEF, Kasturi Nagar, Bengaluru , Karnataka, India . 560043</p>
              <p>TUMU food stuff Trading LLC — Office : 401 | Al Zarouni Business Centre, Al Barsha 1, Dubai, UAE</p>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}

