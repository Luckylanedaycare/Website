import { Utensils, Clock, Shield, MessageCircle, Shirt, CheckCircle, XCircle } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

const GuidelinesSection = () => {
  const policies = [
    {
      icon: Utensils,
      title: 'Food Policy',
      color: 'bg-gradient-to-br from-rainbow-green/20 via-rainbow-green/10 to-rainbow-green/20',
      iconColor: 'text-rainbow-green',
      content: [
        'Parents are kindly requested to provide home-cooked, nutritious meals that support growing bodies and minds.',
        'We strictly prohibit junk food, chocolates, and fizzy drinks to ensure a healthy eating environment.',
        'This approach helps foster strong nutritional habits from an early age in our nurturing daycare setting.'
      ]
    },
    {
      icon: Clock,
      title: 'Pickup Policy',
      color: 'bg-gradient-to-br from-rainbow-blue/20 via-rainbow-blue/10 to-rainbow-blue/20',
      iconColor: 'text-rainbow-blue',
      content: [
        'Adhere to the designated drop-off and pick-up times (9:00 AM - 5:00 PM) to ensure a smooth daily routine.',
        'Timely pick-ups support our structured schedule and help maintain a safe, organized environment.',
        'In case of delays, please inform us in advance at 9052943076 to arrange necessary support.'
      ]
    },
    {
      icon: Shield,
      title: 'Safety & Health Policy',
      color: 'bg-gradient-to-br from-rainbow-red/20 via-rainbow-red/10 to-rainbow-red/20',
      iconColor: 'text-rainbow-red',
      content: [
        'We maintain a clean and safe environment with daily sanitization of toys, classrooms, and common areas.',
        'Strict guidelines are in place, requiring children showing signs of illness to stay home until fully recovered.',
        'This safeguards the health of our loving community and ensures a hygienic daycare experience.'
      ]
    },
    {
      icon: MessageCircle,
      title: 'Open Communication Policy',
      color: 'bg-gradient-to-br from-rainbow-yellow/20 via-rainbow-yellow/10 to-rainbow-yellow/20',
      iconColor: 'text-rainbow-yellow',
      content: [
        'We cherish building trusting relationships with families, ensuring a collaborative approach to your child\'s development.',
        'Expect consistent communication through daily reports and periodic meetings about your child\'s progress.',
        'Our dedicated staff is available to address your questions or concerns, fostering an open dialogue.'
      ]
    },
    {
      icon: Shirt,
      title: 'Dress Code',
      color: 'bg-gradient-to-br from-rainbow-purple/20 via-rainbow-pink/20 to-rainbow-blue/20',
      iconColor: 'text-rainbow-purple',
      content: [
        'Children should wear soft, flexible outfits that allow for easy movement and comfort during play and learning.',
        'Please label all clothing with your child\'s name to avoid mix-ups and ensure items are returned correctly.',
        'We recommend bright, cheerful colors that are easy to identify and make children feel happy and confident.'
      ]
    }
  ];

  const dosAndDonts = {
    dos: [
      'Do inform us in advance if your child will be absent',
      'Do share any special instructions regarding your child\'s diet, allergies, or needs',
      'Do label your child\'s belongings (bottles, bags, clothes) clearly',
      'Do ensure your child arrives on time to settle into the day\'s routine',
      'Do communicate openly with our staff about your child\'s progress and concerns'
    ],
    donts: [
      'Don\'t send your child to daycare if they are unwell or showing symptoms of illness',
      'Don\'t pack unhealthy snacks, chocolates, or fizzy drinks in your child\'s lunchbox',
      'Don\'t bring toys or valuables from home unless requested for an activity',
      'Don\'t leave without signing your child in and out of the daycare',
      'Don\'t hesitate to ask questions or clarify doubts—we are here to support you'
    ]
  };

  const faqs = [
    {
      question: 'What age group of children do you accept?',
      answer: 'We welcome children from 1.5 years to 5 years, depending on the program (Play Group, Nursery, or Day Care).'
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

  return (
    <section id="guidelines" className="w-full">
      <div className="container mx-auto px-4 py-16">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Guidelines & <span className="text-rainbow">Policies</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Important information to ensure a smooth and safe experience for your child at Lucky Lane
          </p>
        </div>

        {/* Policies */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-20">
          {policies.map((policy, index) => (
            <Card 
              key={index} 
              className="hover-lift border-0 shadow-lg group"
            >
              <CardHeader className={`${policy.color} pb-4`}>
                <CardTitle className="text-lg font-bold text-foreground flex items-center">
                  <policy.icon className={`w-5 h-5 mr-2 ${policy.iconColor}`} />
                  {policy.title}
                </CardTitle>
              </CardHeader>
              <CardContent className="p-6">
                <ul className="space-y-3">
                  {policy.content.map((item, idx) => (
                    <li key={idx} className="text-sm text-muted-foreground flex items-start leading-relaxed">
                      <div className={`w-1.5 h-1.5 rounded-full mt-2 mr-2 flex-shrink-0 ${policy.iconColor.replace('text-', 'bg-')}`} />
                      {item}
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Do's and Don'ts */}
        <div className="mb-20">
          <h3 className="text-3xl font-bold text-center mb-12">
            Parent Guidelines: <span className="text-rainbow">Do's & Don'ts</span>
          </h3>
          
          <div className="grid md:grid-cols-2 gap-10">
            {/* Do's */}
            <Card className="hover-lift border-0 shadow-lg">
              <CardHeader className="bg-gradient-to-br from-rainbow-green/20 via-rainbow-green/10 to-rainbow-green/20 pb-6">
                <CardTitle className="text-xl font-bold text-foreground flex items-center">
                  <CheckCircle className="w-6 h-6 mr-3 text-rainbow-green" />
                  Do's
                </CardTitle>
              </CardHeader>
              <CardContent className="p-8">
                <ul className="space-y-4">
                  {dosAndDonts.dos.map((item, index) => (
                    <li key={index} className="flex items-start text-base">
                      <CheckCircle className="w-5 h-5 text-rainbow-green mr-3 mt-1 flex-shrink-0" />
                      <span className="text-muted-foreground leading-relaxed">{item}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>

            {/* Don'ts */}
            <Card className="hover-lift border-0 shadow-lg">
              <CardHeader className="bg-gradient-to-br from-rainbow-red/20 via-rainbow-red/10 to-rainbow-red/20 pb-6">
                <CardTitle className="text-xl font-bold text-foreground flex items-center">
                  <XCircle className="w-6 h-6 mr-3 text-rainbow-red" />
                  Don'ts
                </CardTitle>
              </CardHeader>
              <CardContent className="p-8">
                <ul className="space-y-4">
                  {dosAndDonts.donts.map((item, index) => (
                    <li key={index} className="flex items-start text-base">
                      <XCircle className="w-5 h-5 text-rainbow-red mr-3 mt-1 flex-shrink-0" />
                      <span className="text-muted-foreground leading-relaxed">{item}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* FAQ */}
        <div className="mb-20">
          <h3 className="text-3xl font-bold text-center mb-12">
            Frequently Asked <span className="text-rainbow">Questions</span>
          </h3>
          
          <div className="grid md:grid-cols-2 gap-8">
            {faqs.map((faq, index) => (
              <Card key={index} className="hover-lift border-0 shadow-lg">
                <CardContent className="p-8">
                  <h4 className="font-bold text-lg text-foreground mb-4 leading-tight">{faq.question}</h4>
                  <p className="text-base text-muted-foreground leading-relaxed">{faq.answer}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default GuidelinesSection;
