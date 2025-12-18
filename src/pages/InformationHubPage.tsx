import React from 'react';
import { FAQ_DATA, LEGAL_CONTENT } from '@/lib/data';
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from '@/components/ui/tabs';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { HelpCircle, ShieldCheck, FileText } from 'lucide-react';
export function InformationHubPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="py-12 md:py-20">
        <div className="text-center mb-12 space-y-4">
          <h1 className="text-4xl font-bold text-forest-900">Information Hub</h1>
          <p className="text-muted-foreground text-lg">Everything you need to know about our services and policies.</p>
        </div>
        <Tabs defaultValue="faq" className="w-full">
          <div className="flex justify-center mb-12">
            <TabsList className="bg-sand-100 p-1 h-14 rounded-2xl">
              <TabsTrigger value="faq" className="rounded-xl px-8 h-full data-[state=active]:bg-white data-[state=active]:text-forest-900 data-[state=active]:shadow-sm">
                <HelpCircle className="h-4 w-4 mr-2" /> FAQ
              </TabsTrigger>
              <TabsTrigger value="privacy" className="rounded-xl px-8 h-full data-[state=active]:bg-white data-[state=active]:text-forest-900 data-[state=active]:shadow-sm">
                <ShieldCheck className="h-4 w-4 mr-2" /> Privacy
              </TabsTrigger>
              <TabsTrigger value="terms" className="rounded-xl px-8 h-full data-[state=active]:bg-white data-[state=active]:text-forest-900 data-[state=active]:shadow-sm">
                <FileText className="h-4 w-4 mr-2" /> Terms
              </TabsTrigger>
            </TabsList>
          </div>
          <TabsContent value="faq" className="max-w-3xl mx-auto">
            <div className="bg-white p-8 rounded-3xl shadow-soft border border-sand-100">
              <h2 className="text-2xl font-bold text-forest-900 mb-8">Frequently Asked Questions</h2>
              <Accordion type="single" collapsible className="w-full">
                {FAQ_DATA.map((item, i) => (
                  <AccordionItem key={i} value={`item-${i}`} className="border-sand-100">
                    <AccordionTrigger className="text-left font-bold text-forest-900 hover:text-forest-700">
                      {item.question}
                    </AccordionTrigger>
                    <AccordionContent className="text-muted-foreground leading-relaxed">
                      {item.answer}
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </div>
          </TabsContent>
          <TabsContent value="privacy" className="max-w-3xl mx-auto">
            <div className="bg-white p-8 rounded-3xl shadow-soft border border-sand-100">
              <h2 className="text-2xl font-bold text-forest-900 mb-6">Privacy Policy</h2>
              <div className="prose prose-forest max-w-none text-muted-foreground leading-relaxed space-y-4">
                <p>{LEGAL_CONTENT.privacy}</p>
                <p>
                  We use cookies to enhance your browsing experience and analyze site traffic. By continuing to use our site, you consent to our use of cookies. We do not track your activity across other websites.
                </p>
                <h3 className="text-lg font-bold text-forest-900 pt-4">Data Security</h3>
                <p>
                  All sensitive data is encrypted using 256-bit SSL technology. Our servers are located in secure facilities with 24/7 monitoring.
                </p>
              </div>
            </div>
          </TabsContent>
          <TabsContent value="terms" className="max-w-3xl mx-auto">
            <div className="bg-white p-8 rounded-3xl shadow-soft border border-sand-100">
              <h2 className="text-2xl font-bold text-forest-900 mb-6">Terms of Service</h2>
              <div className="prose prose-forest max-w-none text-muted-foreground leading-relaxed space-y-4">
                <p>{LEGAL_CONTENT.terms}</p>
                <h3 className="text-lg font-bold text-forest-900 pt-4">User Responsibilities</h3>
                <p>
                  Users are responsible for providing accurate information when submitting inquiries or applications. Any fraudulent activity will result in immediate termination of access to our services.
                </p>
                <h3 className="text-lg font-bold text-forest-900 pt-4">Limitation of Liability</h3>
                <p>
                  Summit Estates is not liable for any indirect, incidental, or consequential damages arising from the use of our website or services.
                </p>
              </div>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}