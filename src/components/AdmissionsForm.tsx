import { useState } from 'react';
import { User, Calendar, MapPin, Phone, Mail, Send, CheckCircle } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';

const AdmissionsForm = () => {
  const [formData, setFormData] = useState({
    fullName: '',
    dateOfBirth: '',
    gender: '',
    address: '',
    pincode: '',
    fathersName: '',
    mothersName: '',
    contactNumber: '',
    email: '',
    additionalInfo: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const { toast } = useToast();

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      // Prepare the message for WhatsApp with proper formatting
      const whatsappMessage = `🎉 *New Admission Inquiry* 🎉

*Child Details:*
• Name: ${formData.fullName}
• Date of Birth: ${formData.dateOfBirth}
• Gender: ${formData.gender}

*Parent Details:*
• Father's Name: ${formData.fathersName}
• Mother's Name: ${formData.mothersName}
• Contact: ${formData.contactNumber}
• Email: ${formData.email}

*Address:*
${formData.address}
Pincode: ${formData.pincode}

*Additional Information:*
${formData.additionalInfo || 'No additional information provided'}

---
*Submitted via Lucky Lane Website*`;

      // Also create a simplified version for better compatibility
      const simpleMessage = `New Admission Inquiry

Child Details:
Name: ${formData.fullName}
Date of Birth: ${formData.dateOfBirth}
Gender: ${formData.gender}

Parent Details:
Father's Name: ${formData.fathersName}
Mother's Name: ${formData.mothersName}
Contact: ${formData.contactNumber}
Email: ${formData.email}

Address:
${formData.address}
Pincode: ${formData.pincode}

Additional Information:
${formData.additionalInfo || 'No additional information provided'}

Submitted via Lucky Lane Website`;

      // Create a more reliable WhatsApp URL
      const phoneNumber = '919052943076';
      const encodedMessage = encodeURIComponent(whatsappMessage);
      const encodedSimpleMessage = encodeURIComponent(simpleMessage);
      
      // Try multiple WhatsApp URL formats for better compatibility
      const whatsappUrls = [
        `https://wa.me/${phoneNumber}?text=${encodedMessage}`,
        `https://api.whatsapp.com/send?phone=${phoneNumber}&text=${encodedMessage}`,
        `https://wa.me/${phoneNumber}?text=${encodedSimpleMessage}`,
        `https://api.whatsapp.com/send?phone=${phoneNumber}&text=${encodedSimpleMessage}`,
        `whatsapp://send?phone=${phoneNumber}&text=${encodedMessage}`
      ];
      
      // Debug: Log the URLs to console
      console.log('WhatsApp URLs:', whatsappUrls);
      console.log('Original Message:', whatsappMessage);
      console.log('Encoded Message:', encodedMessage);
      
      // Try the first URL (most reliable)
      let opened = false;
      try {
        const newWindow = window.open(whatsappUrls[0], '_blank');
        if (newWindow) {
          opened = true;
        }
      } catch (error) {
        console.log('First URL failed, trying alternatives...');
      }
      
      // If first attempt failed, try alternative URLs
      if (!opened) {
        setTimeout(() => {
          try {
            window.open(whatsappUrls[1], '_blank');
            opened = true;
          } catch (error) {
            console.log('Second URL failed, trying third...');
            try {
              window.open(whatsappUrls[2], '_blank');
              opened = true;
            } catch (error) {
              console.log('Third URL failed, trying fourth...');
              try {
                window.open(whatsappUrls[3], '_blank');
                opened = true;
              } catch (error) {
                console.log('All URLs failed, using clipboard fallback');
                // Final fallback: Copy to clipboard
                navigator.clipboard.writeText(whatsappMessage).then(() => {
                  window.open(`https://wa.me/${phoneNumber}`, '_blank');
                  toast({
                    title: "Message Copied!",
                    description: "The message has been copied to your clipboard. Paste it in WhatsApp and send.",
                  });
                }).catch(() => {
                  window.open(`https://wa.me/${phoneNumber}`, '_blank');
                });
              }
            }
          }
        }, 100);
      }

      // Prepare email content
      const emailSubject = `New Admission Inquiry - ${formData.fullName}`;
      const emailBody = `Dear Lucky Lane Team,

A new admission inquiry has been submitted through the website:

Child Details:
- Name: ${formData.fullName}
- Date of Birth: ${formData.dateOfBirth}
- Gender: ${formData.gender}

Parent Details:
- Father's Name: ${formData.fathersName}
- Mother's Name: ${formData.mothersName}
- Contact Number: ${formData.contactNumber}
- Email: ${formData.email}

Address:
${formData.address}
Pincode: ${formData.pincode}

Additional Information:
${formData.additionalInfo || 'No additional information provided'}

Please contact the family at your earliest convenience.

Best regards,
Lucky Lane Website`;

      // Open email client
      const emailUrl = `mailto:sindhura@luckylanedaycare.org?subject=${encodeURIComponent(emailSubject)}&body=${encodeURIComponent(emailBody)}`;
      window.open(emailUrl, '_blank');

      setIsSubmitted(true);
      toast({
        title: "Form Submitted Successfully!",
        description: "WhatsApp opened with your message pre-filled. Just click send! Email also opened as backup.",
      });

      // Reset form after 3 seconds
      setTimeout(() => {
        setIsSubmitted(false);
        setFormData({
          fullName: '',
          dateOfBirth: '',
          gender: '',
          address: '',
          pincode: '',
          fathersName: '',
          mothersName: '',
          contactNumber: '',
          email: '',
          additionalInfo: '',
        });
      }, 3000);

    } catch (error) {
      toast({
        title: "Error",
        description: "There was an error submitting the form. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isSubmitted) {
    return (
      <section id="admissions" className="py-16 bg-muted/30">
        <div className="container mx-auto px-4">
          <Card className="max-w-2xl mx-auto hover-lift border-0 shadow-soft">
            <CardContent className="p-8 text-center">
              <div className="w-16 h-16 bg-soft-green rounded-full flex items-center justify-center mx-auto mb-4">
                <CheckCircle className="w-8 h-8 text-rainbow-green" />
              </div>
              <h2 className="text-2xl font-bold mb-4 text-foreground">Form Submitted Successfully!</h2>
              <p className="text-muted-foreground mb-6">
                Thank you for your interest in Lucky Lane Early Childhood. We've opened WhatsApp with your message pre-filled - just click send! 
                Email has also been opened as a backup option.
              </p>
              
              {/* Manual Copy Button */}
              <div className="mb-6">
                <Button
                  onClick={() => {
                    const message = `🎉 *New Admission Inquiry* 🎉

*Child Details:*
• Name: ${formData.fullName}
• Date of Birth: ${formData.dateOfBirth}
• Gender: ${formData.gender}

*Parent Details:*
• Father's Name: ${formData.fathersName}
• Mother's Name: ${formData.mothersName}
• Contact: ${formData.contactNumber}
• Email: ${formData.email}

*Address:*
${formData.address}
Pincode: ${formData.pincode}

*Additional Information:*
${formData.additionalInfo || 'No additional information provided'}

---
*Submitted via Lucky Lane Website*`;
                    
                    navigator.clipboard.writeText(message).then(() => {
                      toast({
                        title: "Message Copied!",
                        description: "Message copied to clipboard. Open WhatsApp and paste it.",
                      });
                    });
                  }}
                  variant="outline"
                  className="mr-4"
                >
                  📋 Copy Message
                </Button>
                
                <Button
                  onClick={() => window.open('https://wa.me/919052943076', '_blank')}
                  className="bg-[#25D366] hover:bg-[#20BA5A] text-white"
                >
                  📱 Open WhatsApp
                </Button>
              </div>
              
              <p className="text-sm text-muted-foreground">
                We'll get back to you within 24 hours.
              </p>
            </CardContent>
          </Card>
        </div>
      </section>
    );
  }

  return (
    <section id="admissions" className="w-full">
      <div className="container mx-auto px-4 py-16">
        {/* Section Header */}
        <div className="text-center mb-6">
          <h2 className="text-2xl md:text-3xl font-bold mb-3">
            <span className="text-rainbow">Admissions</span>
          </h2>
          <p className="text-sm text-muted-foreground max-w-xl mx-auto">
            Ready to give your child the best start in life? Fill out our admission form and we'll get back to you soon.
          </p>
        </div>

        {/* Admission Form */}
        <Card className="max-w-3xl mx-auto hover-lift border-0 shadow-soft">
          <CardHeader className="bg-soft-blue py-4">
            <CardTitle className="text-center text-lg font-bold text-foreground flex items-center justify-center">
              <User className="w-5 h-5 mr-2 text-rainbow-blue" />
              Online Admission Form
            </CardTitle>
          </CardHeader>
          <CardContent className="p-4">
            <form onSubmit={handleSubmit} className="space-y-4">
              {/* Child Details */}
              <div className="space-y-3">
                <h3 className="text-base font-bold text-foreground border-b pb-1">Child Details</h3>
                
                <div className="grid md:grid-cols-3 gap-3">
                  <div className="space-y-1">
                    <Label htmlFor="fullName" className="text-sm text-foreground">Full Name *</Label>
                    <Input
                      id="fullName"
                      value={formData.fullName}
                      onChange={(e) => handleInputChange('fullName', e.target.value)}
                      placeholder="Enter child's full name"
                      required
                      className="h-9"
                    />
                  </div>
                  
                  <div className="space-y-1">
                    <Label htmlFor="dateOfBirth" className="text-sm text-foreground">Date of Birth *</Label>
                    <Input
                      id="dateOfBirth"
                      type="date"
                      value={formData.dateOfBirth}
                      onChange={(e) => handleInputChange('dateOfBirth', e.target.value)}
                      required
                      className="h-9"
                    />
                  </div>

                  <div className="space-y-1">
                    <Label htmlFor="gender" className="text-sm text-foreground">Gender *</Label>
                    <Select value={formData.gender} onValueChange={(value) => handleInputChange('gender', value)}>
                      <SelectTrigger className="h-9">
                        <SelectValue placeholder="Select gender" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Male">Male</SelectItem>
                        <SelectItem value="Female">Female</SelectItem>
                        <SelectItem value="Other">Other</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              </div>

              {/* Address Details */}
              <div className="space-y-3">
                <h3 className="text-base font-bold text-foreground border-b pb-1">Address Details</h3>
                
                <div className="space-y-1">
                  <Label htmlFor="address" className="text-sm text-foreground">Address *</Label>
                  <Textarea
                    id="address"
                    value={formData.address}
                    onChange={(e) => handleInputChange('address', e.target.value)}
                    placeholder="Enter complete address"
                    required
                    rows={2}
                    className="text-sm"
                  />
                </div>

                <div className="space-y-1">
                  <Label htmlFor="pincode" className="text-sm text-foreground">Pincode *</Label>
                  <Input
                    id="pincode"
                    value={formData.pincode}
                    onChange={(e) => handleInputChange('pincode', e.target.value)}
                    placeholder="Enter pincode"
                    required
                    pattern="[0-9]{6}"
                    maxLength={6}
                    className="h-9"
                  />
                </div>
              </div>

              {/* Parent Details */}
              <div className="space-y-3">
                <h3 className="text-base font-bold text-foreground border-b pb-1">Parent Details</h3>
                
                <div className="grid md:grid-cols-2 gap-3">
                  <div className="space-y-1">
                    <Label htmlFor="fathersName" className="text-sm text-foreground">Father's Name *</Label>
                    <Input
                      id="fathersName"
                      value={formData.fathersName}
                      onChange={(e) => handleInputChange('fathersName', e.target.value)}
                      placeholder="Enter father's name"
                      required
                      className="h-9"
                    />
                  </div>
                  
                  <div className="space-y-1">
                    <Label htmlFor="mothersName" className="text-sm text-foreground">Mother's Name *</Label>
                    <Input
                      id="mothersName"
                      value={formData.mothersName}
                      onChange={(e) => handleInputChange('mothersName', e.target.value)}
                      placeholder="Enter mother's name"
                      required
                      className="h-9"
                    />
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-3">
                  <div className="space-y-1">
                    <Label htmlFor="contactNumber" className="text-sm text-foreground">Contact Number *</Label>
                    <Input
                      id="contactNumber"
                      value={formData.contactNumber}
                      onChange={(e) => handleInputChange('contactNumber', e.target.value)}
                      placeholder="Enter contact number"
                      required
                      pattern="[0-9]{10}"
                      maxLength={10}
                      className="h-9"
                    />
                  </div>
                  
                  <div className="space-y-1">
                    <Label htmlFor="email" className="text-sm text-foreground">Email ID *</Label>
                    <Input
                      id="email"
                      type="email"
                      value={formData.email}
                      onChange={(e) => handleInputChange('email', e.target.value)}
                      placeholder="Enter email address"
                      required
                      className="h-9"
                    />
                  </div>
                </div>
              </div>

              {/* Additional Information */}
              <div className="space-y-3">
                <h3 className="text-base font-bold text-foreground border-b pb-1">Additional Information</h3>
                
                <div className="space-y-1">
                  <Label htmlFor="additionalInfo" className="text-sm text-foreground">Any special requirements or notes</Label>
                  <Textarea
                    id="additionalInfo"
                    value={formData.additionalInfo}
                    onChange={(e) => handleInputChange('additionalInfo', e.target.value)}
                    placeholder="Please mention any special requirements, allergies, or additional information about your child"
                    rows={2}
                    className="text-sm"
                  />
                </div>
              </div>

              {/* Submit Button */}
              <div className="text-center pt-4">
                <Button 
                  type="submit" 
                  size="default" 
                  className="w-full md:w-auto px-6 h-10"
                  disabled={isSubmitting}
                >
                  {isSubmitting ? (
                    <>
                      <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin mr-2" />
                      Submitting...
                    </>
                  ) : (
                    <>
                      <Send className="w-4 h-4 mr-2" />
                      Submit Application
                    </>
                  )}
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>
      </div>
    </section>
  );
};

export default AdmissionsForm;
