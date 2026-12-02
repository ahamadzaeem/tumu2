import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Terms of Use | TUMU",
  description: "TUMU Terms of Use - Terms and conditions for using the TUMU website.",
};

export default function TermsPage() {
  return (
    <main className="min-h-screen bg-[#FAF4E7] flex flex-col selection:bg-[#DB3E59] selection:text-white font-sans">
      <Header />

      <section className="w-full max-w-[960px] mx-auto px-6 sm:px-10 pt-32 sm:pt-36 pb-20">
        <span className="font-heading font-black text-sm uppercase tracking-[0.2em] text-[#DB3E59] block mb-3">
          LEGAL
        </span>
        <h1 className="text-4xl sm:text-5xl font-black uppercase tracking-tight text-[#162B3A] mb-3">
          TERMS OF USE
        </h1>
        <p className="text-sm font-bold text-[#162B3A]/60 mb-10">
          Last updated: 3 DEC 2026
        </p>

        <div className="bg-white rounded-3xl p-6 sm:p-10 border border-[#162B3A]/10 shadow-sm space-y-6 text-[#162B3A]/85 text-sm sm:text-base leading-relaxed">
          <p>
            Welcome to TUMU. By accessing or using this website, you agree to comply with the following Terms of Use. If you do not agree with these terms, please discontinue use of the website.
          </p>
          <p className="font-semibold text-[#162B3A]">
            This website is owned and operated by Starhub Food Works Pvt Ltd India &amp; TUMU food stuff Trading LLC UAE.
          </p>

          <div>
            <h2 className="text-lg font-black uppercase text-[#162B3A] mb-2">1. Website Purpose</h2>
            <p>
              The TUMU website provides information about our brand, products, outlet locations, franchise opportunities, business partnerships and catering services. All information is provided for general informational purposes and is subject to change without prior notice.
            </p>
          </div>

          <div>
            <h2 className="text-lg font-black uppercase text-[#162B3A] mb-2">2. Intellectual Property Rights</h2>
            <p>
              All intellectual property displayed on this website, including but not limited to the TUMU name, logos, trademarks, brand identity, product designs, packaging, photographs, videos, graphics, written content and proprietary concepts, is owned by or licensed to TUMU. No content may be copied, reproduced, modified, distributed, published or commercially exploited without prior written permission from TUMU or the relevant rights holder, except as permitted by applicable law.
            </p>
          </div>

          <div>
            <h2 className="text-lg font-black uppercase text-[#162B3A] mb-2">3. Use of Website</h2>
            <p className="mb-2">Users agree to use this website only for lawful purposes and must not:</p>
            <ul className="list-disc pl-5 space-y-1">
              <li>Misuse or interfere with the website&apos;s functionality or security.</li>
              <li>Submit false, misleading or fraudulent information.</li>
              <li>Attempt to gain unauthorised access to website systems or data.</li>
              <li>Use TUMU&apos;s intellectual property without authorisation.</li>
              <li>Misrepresent any association, partnership or affiliation with TUMU.</li>
            </ul>
          </div>

          <div>
            <h2 className="text-lg font-black uppercase text-[#162B3A] mb-2">4. Product Information and Availability</h2>
            <p>
              Product flavours, ingredients, images, pricing, promotions and availability may vary depending on the country, outlet, season and local market conditions. Product images are for illustrative purposes, and actual presentation may vary. TUMU reserves the right to modify, introduce or discontinue products and services without prior notice, subject to applicable law.
            </p>
          </div>

          <div>
            <h2 className="text-lg font-black uppercase text-[#162B3A] mb-2">5. Ingredients and Allergen Information</h2>
            <p>
              TUMU products may contain or come into contact with allergens. Customers with food allergies, intolerances or specific dietary requirements are advised to confirm ingredient and allergen information with the respective outlet before consumption.
            </p>
          </div>

          <div>
            <h2 className="text-lg font-black uppercase text-[#162B3A] mb-2">6. Franchise and Business Opportunities</h2>
            <p>
              Information relating to franchise opportunities, business partnerships and commercial collaborations is provided for preliminary informational purposes only. Submitting an enquiry does not constitute an offer, approval, commitment, reservation of territory or grant of franchise rights. All franchise arrangements, territorial rights, commercial terms and business partnerships are subject to separate evaluation, approval and formally executed written agreements.
            </p>
          </div>

          <div>
            <h2 className="text-lg font-black uppercase text-[#162B3A] mb-2">7. International Operations</h2>
            <p>
              TUMU may operate through company-owned outlets, authorised franchisees, licensees or business partners across different countries. Products, services, operating policies and commercial arrangements may vary according to local laws, regulations and market requirements.
            </p>
          </div>

          <div>
            <h2 className="text-lg font-black uppercase text-[#162B3A] mb-2">8. Third-Party Links</h2>
            <p>
              This website may contain links to external websites, social media platforms and third-party services. TUMU is not responsible for the content, availability, accuracy or practices of independently operated third-party websites.
            </p>
          </div>

          <div>
            <h2 className="text-lg font-black uppercase text-[#162B3A] mb-2">9. Limitation of Liability</h2>
            <p>
              While TUMU makes reasonable efforts to ensure the accuracy and reliability of website information, we do not guarantee that all content will be complete, accurate, current or continuously available. To the extent permitted by applicable law, TUMU shall not be liable for losses or damages arising from the use of, or inability to use, this website. Nothing in these Terms of Use excludes or limits any liability or consumer rights that cannot lawfully be excluded or limited.
            </p>
          </div>

          <div>
            <h2 className="text-lg font-black uppercase text-[#162B3A] mb-2">10. Privacy</h2>
            <p>
              The collection and processing of personal information through this website are governed by our Privacy Policy.
            </p>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}

