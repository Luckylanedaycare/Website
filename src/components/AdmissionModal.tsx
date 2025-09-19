import { useState } from 'react';
import { X, User, Send } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useToast } from '@/hooks/use-toast';

interface AdmissionModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const AdmissionModal = ({ isOpen, onClose }: AdmissionModalProps) => {
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);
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

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      // Format WhatsApp message
      const whatsappMessage = `🎓 *New Admission Application* 🎓

👶 *Child Details:*
• Name: ${formData.fullName}
• Date of Birth: ${formData.dateOfBirth}
• Gender: ${formData.gender}

🏠 *Address:*
• Address: ${formData.address}
• Pincode: ${formData.pincode}

👨‍👩‍👧‍👦 *Parent Details:*
• Father's Name: ${formData.fathersName}
• Mother's Name: ${formData.mothersName}
• Contact: ${formData.contactNumber}
• Email: ${formData.email}

📝 *Additional Information:*
${formData.additionalInfo || 'None provided'}

Please contact us for further processing. Thank you!`;

      // Open WhatsApp
      const whatsappUrl = `https://wa.me/9052943076?text=${encodeURIComponent(whatsappMessage)}`;
      window.open(whatsappUrl, '_blank');

      // Send email
      const emailSubject = 'New Admission Application - Lucky Lane Early Childhood';
      const emailBody = `Dear Lucky Lane Team,

Please find below the admission application details:

${whatsappMessage}

Best regards,
${formData.fathersName}`;

      const emailUrl = `mailto:lucky.lane.daycare@gmail.com?subject=${encodeURIComponent(emailSubject)}&body=${encodeURIComponent(emailBody)}`;
      window.open(emailUrl, '_blank');

      toast({
        title: "Application Submitted!",
        description: "Your application has been sent via WhatsApp and email. We'll contact you soon!",
      });

      // Reset form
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

      onClose();
    } catch (error) {
      toast({
        title: "Error",
        description: "There was an error submitting your application. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="relative max-w-5xl w-full max-h-[95vh] overflow-y-auto">
        <Card className="hover-lift border-0 shadow-lg">
          <CardHeader className="bg-soft-blue py-4">
            <div className="flex items-center justify-between">
              <CardTitle className="text-center text-lg font-bold text-foreground flex items-center justify-center">
                <User className="w-5 h-5 mr-2 text-rainbow-blue" />
                Online Admission Form
              </CardTitle>
              <Button
                variant="ghost"
                size="icon"
                onClick={onClose}
                className="h-8 w-8 text-foreground hover:bg-white/20"
              >
                <X className="w-4 h-4" />
              </Button>
            </div>
          </CardHeader>
          <CardContent className="p-6">
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Child Details */}
              <div className="space-y-4">
                <h3 className="text-lg font-bold text-foreground border-b pb-2">Child Details</h3>
                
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
              <div className="space-y-4">
                <h3 className="text-lg font-bold text-foreground border-b pb-2">Address Details</h3>
                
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
              <div className="space-y-4">
                <h3 className="text-lg font-bold text-foreground border-b pb-2">Parent Details</h3>
                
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
              <div className="space-y-4">
                <h3 className="text-lg font-bold text-foreground border-b pb-2">Additional Information</h3>
                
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
              <div className="text-center pt-6 pb-4">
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
    </div>
  );
};

export default AdmissionModal;
