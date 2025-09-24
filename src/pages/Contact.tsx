import { useState } from 'react';
import { Plus, Minus } from 'lucide-react';
import Header from '@/components/Header';
import GuidelinesSection from '@/components/GuidelinesSection';
import Footer from '@/components/Footer';
import WhatsAppButton from '@/components/WhatsAppButton';

const Contact = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const faqs = [
    {
      question: 'What age group of children do you accept?',
      answer: 'We welcome children from 1.5 years to 4 years, depending on the program (Play Group, Nursery, or Day Care).'
    },
    {
      question: 'What are your operating hours?',
      answer: 'Our Day Care is open from 9:00 AM to 5:00 PM (Monday to Friday). Play Group sessions usually run in the morning hours.'
    },
    {
      question: 'Do you provide meals and snacks?',
      answer: 'No, we currently do not provide meals and snacks. Parents are requested to send food and snacks for their child.'
    },
    {
      question: 'How do you ensure the safety of children?',
      answer: 'We have CCTV surveillance, verified staff, child-safe classrooms, and strict safety protocols in place.'
    },
    {
      question: 'What activities are included in the Play Group?',
      answer: 'Our Play Group includes storytelling, rhymes, music, dance, art & craft, indoor/outdoor play, and early learning activities to develop social and cognitive skills.'
    },
    {
      question: 'How do you handle emergencies or if a child falls sick?',
      answer: 'We have a first-aid trained team on-site. In case of illness or injury, parents are immediately informed, and if needed, medical care is arranged.'
    },
    {
      question: 'Can parents visit during the day?',
      answer: 'Yes, parents are welcome to visit with prior intimation. We maintain an open communication policy to keep parents connected.'
    },
    {
      question: 'What should parents send with their child?',
      answer: 'Parents are requested to send a water bottle, extra set of clothes, diapers (if required), meals/snacks, and any specific comfort item the child may need.'
    },
    {
      question: 'How do you track the child\'s progress?',
      answer: 'We share regular updates, monthly reports, and photographs with parents to keep them informed about their child\'s activities and development.'
    },
    {
      question: 'Do you celebrate festivals and events?',
      answer: 'Yes, we celebrate festivals, birthdays, and special theme days to give children a joyful and culturally rich experience.'
    },
    {
      question: 'How do you handle discipline?',
      answer: 'We follow a positive discipline approach – encouraging good behavior through guidance, appreciation, and gentle correction (no scolding or punishment).'
    },
    {
      question: 'How are fees structured?',
      answer: 'Fees depend on the program chosen (Day Care or Play Group) and the hours required. Detailed fee structure is available at our center.'
    },
    {
      question: 'How can I enroll my child?',
      answer: 'You can contact us at 9052943076 / 9392243076 or visit our center to fill out the admission form and complete registration.'
    }
  ];

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <div className="min-h-screen">
      <Header />
      <main>
        <div className="pt-24">
          <GuidelinesSection />
        </div>
        
        {/* FAQ Section */}
        <section className="w-full py-16">
          <div className="container mx-auto px-4">
            {/* Section Header */}
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">
                Frequently Asked <span className="text-rainbow">Questions</span>
              </h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                Find answers to common questions about our daycare services, policies, and procedures.
              </p>
            </div>

            {/* FAQ Items - 2 Columns */}
            <div className="max-w-6xl mx-auto">
              <div className="grid md:grid-cols-2 gap-6">
                {faqs.map((faq, index) => (
                  <div 
                    key={index} 
                    className={`bg-white rounded-xl shadow-soft border border-muted/20 overflow-hidden transition-all duration-500 ease-out hover:shadow-xl hover:scale-[1.02] ${
                      openIndex === index ? 'shadow-xl scale-[1.02] border-rainbow-blue/30 bg-gradient-to-br from-white to-rainbow-blue/5' : ''
                    }`}
                  >
                    <button
                      onClick={() => toggleFAQ(index)}
                      className={`w-full px-6 py-5 text-left flex items-center justify-between transition-all duration-300 ease-out ${
                        openIndex === index 
                          ? 'bg-gradient-to-r from-rainbow-blue/10 to-rainbow-purple/10 hover:from-rainbow-blue/15 hover:to-rainbow-purple/15' 
                          : 'hover:bg-gradient-to-r hover:from-muted/20 hover:to-muted/10'
                      }`}
                    >
                      <h3 className={`text-lg font-semibold pr-4 transition-all duration-300 ${
                        openIndex === index ? 'text-rainbow-blue' : 'text-foreground'
                      }`}>
                        {faq.question}
                      </h3>
                      <div className="flex-shrink-0">
                        {openIndex === index ? (
                          <div className="w-8 h-8 rounded-full bg-rainbow-blue/20 flex items-center justify-center">
                            <Minus className="w-5 h-5 text-rainbow-blue transition-all duration-500 rotate-180 scale-110" />
                          </div>
                        ) : (
                          <div className="w-8 h-8 rounded-full bg-rainbow-blue/10 flex items-center justify-center group-hover:bg-rainbow-blue/20 transition-all duration-300">
                            <Plus className="w-5 h-5 text-rainbow-blue transition-all duration-300 group-hover:scale-110" />
                          </div>
                        )}
                      </div>
                    </button>
                    
                    {/* Answer Section */}
                    <div 
                      className={`overflow-hidden transition-all duration-500 ease-out ${
                        openIndex === index 
                          ? 'max-h-screen opacity-100 transform translate-y-0' 
                          : 'max-h-0 opacity-0 transform -translate-y-2'
                      }`}
                    >
                      <div className="px-6 pb-6">
                        <div className={`border-t pt-4 transition-all duration-500 ${
                          openIndex === index 
                            ? 'border-rainbow-blue/30' 
                            : 'border-muted/50'
                        }`}>
                          <p className={`leading-relaxed transition-all duration-500 ${
                            openIndex === index 
                              ? 'text-foreground' 
                              : 'text-muted-foreground'
                          }`}>
                            {faq.answer}
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Contact CTA */}
            <div className="text-center mt-12">
              <p className="text-muted-foreground mb-4">
                Still have questions? We're here to help!
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <a
                  href="https://wa.me/919052943076"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center px-6 py-3 bg-rainbow-green text-white rounded-lg hover:bg-rainbow-green/90 transition-colors"
                >
                  📱 WhatsApp Us
                </a>
                <button
                  onClick={() => {
                    window.location.href = 'tel:+919052943076';
                  }}
                  className="inline-flex items-center justify-center px-6 py-3 bg-rainbow-orange text-white rounded-lg hover:bg-rainbow-orange/90 transition-colors"
                >
                  📞 Call Now
                </button>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
      <WhatsAppButton />
    </div>
  );
};

export default Contact;
