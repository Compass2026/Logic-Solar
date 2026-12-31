import React from 'react';
import { motion } from 'motion/react';
import { PageHero } from '../components/PageHero';
import { SEO } from '../components/SEO';
import { Shield, Lock, FileText, Eye, UserCheck, Bell, MessageCircle, HelpCircle, Smartphone } from 'lucide-react';

export const Privacy = () => {
  const sections = [
    {
      title: "1. Information We Collect",
      icon: Eye,
      content: "We collect the following types of personal information when you submit a form or interact with our website: Contact Information such as your name, phone number, email address, and physical address. Project Information such as your energy needs, property details, or solar preferences. Device & Browsing Data such as IP address, browser type, referring URLs, and usage data through cookies and analytics tools."
    },
    {
      title: "2. How We Collect Information",
      icon: FileText,
      content: "We collect your information when you: Submit a contact or lead form on our Website. Communicate with us by phone, email, or other means. Use our Website or engage with our marketing campaigns (e.g., Facebook, Google Ads, etc.)."
    },
    {
      title: "3. Use of Your Information",
      icon: Shield,
      content: "We may use the information we collect for the following purposes: To contact you regarding your inquiry about solar products or services. To provide quotes, schedule consultations, and manage customer relationships. To improve our Website, services, and user experience. To send emails or text messages only to people who have agreed to receive them. To comply with legal obligations or enforce our Terms of Service."
    },
    {
      title: "4. Sharing of Your Information",
      icon: Lock,
      content: "We do not sell or rent your personal information. We may share your data with: Authorized employees and agents of Logic Solar LLC. Third-party service providers who help operate our website, CRM systems, or marketing tools. Government or legal authorities, if required by law. None of the sharing described above includes text messaging opt-in data or consent. That information is not shared with any third party."
    },
    {
      title: "5. Opt-In and Communication",
      icon: MessageCircle,
      content: "When you fill out a form on our website, you can choose to be contacted by phone and text message by checking the consent box on that form. Your consent is not a condition of any purchase. You can withdraw it at any time by replying STOP to a text message, by asking to be placed on our Do Not Call list, or by contacting us."
    },
    {
      title: "6. Text Messages",
      icon: Smartphone,
      content: "If you agree to receive text messages from Logic Solar, we use your mobile number to text you about your request for a quote and about your solar or roofing project, such as appointment scheduling, project status, inspection and billing updates. Message frequency varies. Message and data rates may apply. Reply HELP for help or STOP to opt out at any time. Logic Solar does not sell, rent or share your mobile number or your text message consent with third parties or affiliates for their marketing or promotional purposes."
    },
    {
      title: "7. Data Security",
      icon: Shield,
      content: "We implement reasonable security measures to protect your personal information from unauthorized access, disclosure, or misuse. However, no method of transmission over the internet is 100% secure."
    },
    {
      id: "cookies",
      title: "8. Cookies and Tracking Technologies",
      icon: Bell,
      content: "We use cookies and similar tracking tools to enhance your browsing experience and analyze traffic. You can control cookie preferences through your browser settings."
    },
    {
      title: "9. Your Rights and Choices",
      icon: UserCheck,
      content: "You have the right to: Access the personal information we hold about you. Request corrections or deletions of your personal data. Withdraw your consent to communications at any time. To exercise these rights, please contact us at operations@logic-solar.com or call us at (816) 300-5781"
    },
    {
      title: "10. Children’s Privacy",
      icon: Lock,
      content: "Our Website is not intended for children under 18 years of age. We do not knowingly collect personal information from children."
    },
    {
      title: "11. Changes to This Privacy Policy",
      icon: FileText,
      content: "We may update this Privacy Policy periodically. Any changes will be posted on this page with a revised “Last Updated” date."
    },
    {
      title: "12. Contact Us",
      icon: HelpCircle,
      content: "If you have any questions about this Privacy Policy, please contact us: Logic Solar LLC, 7300 W 110th St, Plaza 1, 7th Floor, Overland Park, KS 66210. Phone: (816) 300-5781. Email: operations@logic-solar.com"
    }
  ];

  return (
    <main className="bg-white">
      <SEO 
        title="Privacy Policy" 
        description="Logic Solar's Privacy Policy describes how we collect, use, and protect your personal information."
      />
      <PageHero 
        title={<>Privacy <br /><span className="text-brand-gold">Policy.</span></>}
        subtitle="Last Updated: December 30, 2026"
        eyebrow="Trust & Security"
        backgroundImage="https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&q=80&w=2000"
      />

      <section className="section-padding">
        <div className="container-custom max-w-4xl">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="prose prose-lg max-w-none text-brand-dark/70"
          >
            <p className="text-xl font-medium text-brand-dark mb-12 leading-relaxed">
              Logic Solar LLC (&quot;Company,&quot; &quot;we,&quot; &quot;our,&quot; or &quot;us&quot;) respects your privacy and is committed to protecting it through this Privacy Policy. This policy describes the types of information we may collect from you or that you may provide when you visit our website <span className="text-brand-gold font-bold">www.logic-solar.com</span> and our practices for collecting, using, maintaining, protecting, and disclosing that information.
            </p>

            <div className="space-y-16">
              {sections.map((section, index) => (
                <motion.div 
                  key={index}
                  id={section.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.05 }}
                  viewport={{ once: true }}
                  className="relative pl-12 md:pl-20 group scroll-mt-32"
                >
                  <div className="absolute left-0 top-0 w-10 h-10 md:w-14 md:h-14 rounded-2xl bg-brand-gold/10 flex items-center justify-center text-brand-gold group-hover:bg-brand-gold group-hover:text-brand-dark transition-all duration-500">
                    <section.icon className="w-5 h-5 md:w-7 md:h-7" />
                  </div>
                  <h3 className="text-2xl md:text-3xl font-black text-brand-dark mb-6 tracking-tight">
                    {section.title}
                  </h3>
                  <p className="text-brand-dark/60 leading-relaxed font-medium">
                    {section.content}
                  </p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Trust Banner */}
      <section className="section-padding pb-32">
        <div className="container-custom">
          <div className="relative rounded-[40px] overflow-hidden bg-brand-dark py-20 px-8 md:px-20 text-center">
            <div className="absolute inset-0 bg-gradient-to-br from-brand-gold/10 to-transparent pointer-events-none" />
            <div className="relative z-10 max-w-2xl mx-auto">
              <Shield className="w-16 h-16 text-brand-gold mx-auto mb-8" />
              <h2 className="text-3xl md:text-5xl font-extrabold text-white mb-6">Your data is safe with us.</h2>
              <p className="text-white/60 text-lg mb-8 leading-relaxed">
                We use industry-standard encryption and security protocols to ensure your personal information remains confidential and secure.
              </p>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
};
