import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Checkbox } from '@/components/ui/checkbox';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { ChevronRight, ChevronLeft, Check } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

interface FormData {
  // Student Information
  childName: string;
  dateOfBirth: string;
  gender: string;
  fatherName: string;
  motherName: string;
  address: string;
  city: string;
  pincode: string;
  
  // Parent/Guardian Info
  primaryContact: string;
  alternateContact: string;
  email: string;
  occupation: string;
  emergencyContact: string;
  relationship: string;
  
  // Medical Information
  allergies: string;
  medications: string;
  medicalConditions: string;
  bloodGroup: string;
  pediatricianName: string;
  doctorContact: string;
  
  // Declaration
  program: string;
  startDate: string;
  termsAgreed: boolean;
  photoConsent: boolean;
  medicalConsent: boolean;
}

const AdmissionForm = () => {
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState<FormData>({
    childName: '',
    dateOfBirth: '',
    gender: '',
    fatherName: '',
    motherName: '',
    address: '',
    city: '',
    pincode: '',
    primaryContact: '',
    alternateContact: '',
    email: '',
    occupation: '',
    emergencyContact: '',
    relationship: '',
    allergies: '',
    medications: '',
    medicalConditions: '',
    bloodGroup: '',
    pediatricianName: '',
    doctorContact: '',
    program: '',
    startDate: '',
    termsAgreed: false,
    photoConsent: false,
    medicalConsent: false,
  });

  const { toast } = useToast();

  const updateFormData = (field: keyof FormData, value: string | boolean) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const nextStep = () => {
    if (currentStep < 4) setCurrentStep(currentStep + 1);
  };

  const prevStep = () => {
    if (currentStep > 1) setCurrentStep(currentStep - 1);
  };

  const handleSubmit = () => {
    // Create email content
    const emailBody = `
New Admission Application for Lucky Lane Early Childhood Day Care

STUDENT INFORMATION:
- Child's Name: ${formData.childName}
- Date of Birth: ${formData.dateOfBirth}
- Gender: ${formData.gender}
- Father's Name: ${formData.fatherName}
- Mother's Name: ${formData.motherName}
- Address: ${formData.address}
- City: ${formData.city}
- Pincode: ${formData.pincode}

PARENT/GUARDIAN INFO:
- Primary Contact: ${formData.primaryContact}
- Alternate Contact: ${formData.alternateContact}
- Email: ${formData.email}
- Occupation: ${formData.occupation}
- Emergency Contact: ${formData.emergencyContact}
- Relationship: ${formData.relationship}

MEDICAL INFORMATION:
- Known Allergies: ${formData.allergies}
- Current Medications: ${formData.medications}
- Medical Conditions: ${formData.medicalConditions}
- Blood Group: ${formData.bloodGroup}
- Pediatrician Name: ${formData.pediatricianName}
- Doctor's Contact: ${formData.doctorContact}

DECLARATION:
- Selected Program: ${formData.program}
- Preferred Start Date: ${formData.startDate}
- Terms Agreed: ${formData.termsAgreed ? 'Yes' : 'No'}
- Photo Consent: ${formData.photoConsent ? 'Yes' : 'No'}
- Medical Consent: ${formData.medicalConsent ? 'Yes' : 'No'}
    `.trim();

    // Create mailto link
    const mailtoLink = `mailto:sindhura@luckylanedaycare.org?subject=New Admission Application - ${formData.childName}&body=${encodeURIComponent(emailBody)}`;
    
    // Open email client
    window.location.href = mailtoLink;

    toast({
      title: "Application Submitted!",
      description: "Your email client will open with the admission details. Please send the email to complete your application.",
    });
  };

  const steps = [
    { number: 1, title: "Student Information", completed: currentStep > 1 },
    { number: 2, title: "Parent/Guardian Info", completed: currentStep > 2 },
    { number: 3, title: "Medical Information", completed: currentStep > 3 },
    { number: 4, title: "Declaration", completed: currentStep > 4 },
  ];

  return (
    <div className="max-w-4xl mx-auto p-6">
      <Card className="mb-8">
        <CardHeader>
          <CardTitle className="text-center text-2xl font-bold text-rainbow">
            Lucky Lane Admission Application
          </CardTitle>
          
          {/* Progress Steps */}
          <div className="flex justify-center mt-6">
            <div className="flex items-center space-x-4">
              {steps.map((step, index) => (
                <div key={step.number} className="flex items-center">
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center text-sm font-medium ${
                    currentStep === step.number
                      ? 'bg-rainbow-blue text-white'
                      : step.completed
                      ? 'bg-rainbow-green text-white'
                      : 'bg-gray-200 text-gray-600'
                  }`}>
                    {step.completed ? <Check className="w-5 h-5" /> : step.number}
                  </div>
                  {index < steps.length - 1 && (
                    <div className={`w-16 h-1 mx-2 ${
                      step.completed ? 'bg-rainbow-green' : 'bg-gray-200'
                    }`} />
                  )}
                </div>
              ))}
            </div>
          </div>
          
          <div className="text-center mt-4">
            <h3 className="text-lg font-semibold">
              STEP {currentStep}: {steps[currentStep - 1].title.toUpperCase()}
            </h3>
          </div>
        </CardHeader>

        <CardContent className="space-y-6">
          {/* Step 1: Student Information */}
          {currentStep === 1 && (
            <div className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="childName">Child's Full Name *</Label>
                  <Input
                    id="childName"
                    placeholder="Enter child's full name"
                    value={formData.childName}
                    onChange={(e) => updateFormData('childName', e.target.value)}
                  />
                </div>
                <div>
                  <Label htmlFor="dateOfBirth">Date of Birth *</Label>
                  <Input
                    id="dateOfBirth"
                    type="date"
                    value={formData.dateOfBirth}
                    onChange={(e) => updateFormData('dateOfBirth', e.target.value)}
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="gender">Gender *</Label>
                  <Select value={formData.gender} onValueChange={(value) => updateFormData('gender', value)}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select gender" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="male">Male</SelectItem>
                      <SelectItem value="female">Female</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label htmlFor="fatherName">Father's Name *</Label>
                  <Input
                    id="fatherName"
                    placeholder="Enter father's name"
                    value={formData.fatherName}
                    onChange={(e) => updateFormData('fatherName', e.target.value)}
                  />
                </div>
              </div>

              <div>
                <Label htmlFor="motherName">Mother's Name *</Label>
                <Input
                  id="motherName"
                  placeholder="Enter mother's name"
                  value={formData.motherName}
                  onChange={(e) => updateFormData('motherName', e.target.value)}
                />
              </div>

              <div>
                <Label htmlFor="address">Address *</Label>
                <Textarea
                  id="address"
                  placeholder="Enter complete address"
                  value={formData.address}
                  onChange={(e) => updateFormData('address', e.target.value)}
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="city">City *</Label>
                  <Input
                    id="city"
                    placeholder="Enter city"
                    value={formData.city}
                    onChange={(e) => updateFormData('city', e.target.value)}
                  />
                </div>
                <div>
                  <Label htmlFor="pincode">Pincode *</Label>
                  <Input
                    id="pincode"
                    placeholder="Enter pincode"
                    value={formData.pincode}
                    onChange={(e) => updateFormData('pincode', e.target.value)}
                  />
                </div>
              </div>
            </div>
          )}

          {/* Step 2: Parent/Guardian Info */}
          {currentStep === 2 && (
            <div className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="primaryContact">Primary Contact Number *</Label>
                  <Input
                    id="primaryContact"
                    placeholder="Enter primary contact"
                    value={formData.primaryContact}
                    onChange={(e) => updateFormData('primaryContact', e.target.value)}
                  />
                </div>
                <div>
                  <Label htmlFor="alternateContact">Alternate Contact Number</Label>
                  <Input
                    id="alternateContact"
                    placeholder="Enter alternate contact"
                    value={formData.alternateContact}
                    onChange={(e) => updateFormData('alternateContact', e.target.value)}
                  />
                </div>
              </div>

              <div>
                <Label htmlFor="email">Email Address *</Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="Enter email address"
                  value={formData.email}
                  onChange={(e) => updateFormData('email', e.target.value)}
                />
              </div>

              <div>
                <Label htmlFor="occupation">Parent's Occupation</Label>
                <Input
                  id="occupation"
                  placeholder="Enter occupation details"
                  value={formData.occupation}
                  onChange={(e) => updateFormData('occupation', e.target.value)}
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="emergencyContact">Emergency Contact *</Label>
                  <Input
                    id="emergencyContact"
                    placeholder="Emergency contact number"
                    value={formData.emergencyContact}
                    onChange={(e) => updateFormData('emergencyContact', e.target.value)}
                  />
                </div>
                <div>
                  <Label htmlFor="relationship">Relationship *</Label>
                  <Select value={formData.relationship} onValueChange={(value) => updateFormData('relationship', value)}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select relationship" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="father">Father</SelectItem>
                      <SelectItem value="mother">Mother</SelectItem>
                      <SelectItem value="guardian">Guardian</SelectItem>
                      <SelectItem value="grandparent">Grandparent</SelectItem>
                      <SelectItem value="other">Other</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </div>
          )}

          {/* Step 3: Medical Information */}
          {currentStep === 3 && (
            <div className="space-y-4">
              <div>
                <Label htmlFor="allergies">Known Allergies</Label>
                <Textarea
                  id="allergies"
                  placeholder="List any known allergies (food, medicine, environmental)"
                  value={formData.allergies}
                  onChange={(e) => updateFormData('allergies', e.target.value)}
                />
              </div>

              <div>
                <Label htmlFor="medications">Current Medications</Label>
                <Textarea
                  id="medications"
                  placeholder="List any current medications and dosages"
                  value={formData.medications}
                  onChange={(e) => updateFormData('medications', e.target.value)}
                />
              </div>

              <div>
                <Label htmlFor="medicalConditions">Medical Conditions</Label>
                <Textarea
                  id="medicalConditions"
                  placeholder="Any chronic conditions or special medical needs"
                  value={formData.medicalConditions}
                  onChange={(e) => updateFormData('medicalConditions', e.target.value)}
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="bloodGroup">Blood Group</Label>
                  <Select value={formData.bloodGroup} onValueChange={(value) => updateFormData('bloodGroup', value)}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select blood group" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="A+">A+</SelectItem>
                      <SelectItem value="A-">A-</SelectItem>
                      <SelectItem value="B+">B+</SelectItem>
                      <SelectItem value="B-">B-</SelectItem>
                      <SelectItem value="AB+">AB+</SelectItem>
                      <SelectItem value="AB-">AB-</SelectItem>
                      <SelectItem value="O+">O+</SelectItem>
                      <SelectItem value="O-">O-</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label htmlFor="pediatricianName">Pediatrician Name</Label>
                  <Input
                    id="pediatricianName"
                    placeholder="Child's doctor name"
                    value={formData.pediatricianName}
                    onChange={(e) => updateFormData('pediatricianName', e.target.value)}
                  />
                </div>
              </div>

              <div>
                <Label htmlFor="doctorContact">Doctor's Contact</Label>
                <Input
                  id="doctorContact"
                  placeholder="Doctor's contact number"
                  value={formData.doctorContact}
                  onChange={(e) => updateFormData('doctorContact', e.target.value)}
                />
              </div>
            </div>
          )}

          {/* Step 4: Declaration */}
          {currentStep === 4 && (
            <div className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="program">Select Program *</Label>
                  <Select value={formData.program} onValueChange={(value) => updateFormData('program', value)}>
                    <SelectTrigger>
                      <SelectValue placeholder="Choose program" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="playgroup">Play Group (1.5-2.5 years)</SelectItem>
                      <SelectItem value="nursery">Nursery (2-3 years)</SelectItem>
                      <SelectItem value="lkg">LKG (3-4 years)</SelectItem>
                      <SelectItem value="ukg">UKG (4-5 years)</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label htmlFor="startDate">Preferred Start Date *</Label>
                  <Input
                    id="startDate"
                    type="date"
                    value={formData.startDate}
                    onChange={(e) => updateFormData('startDate', e.target.value)}
                  />
                </div>
              </div>

              <div className="space-y-4 mt-6">
                <h4 className="text-lg font-semibold text-rainbow-blue">Declaration & Consent</h4>
                
                <div className="flex items-start space-x-3">
                  <Checkbox
                    id="termsAgreed"
                    checked={formData.termsAgreed}
                    onCheckedChange={(checked) => updateFormData('termsAgreed', !!checked)}
                  />
                  <Label htmlFor="termsAgreed" className="text-sm leading-relaxed">
                    I agree to the terms and conditions of Lucky Lane Early Childhood Day Care. I understand the fee structure, policies, and procedures outlined in the admission guidelines.
                  </Label>
                </div>

                <div className="flex items-start space-x-3">
                  <Checkbox
                    id="photoConsent"
                    checked={formData.photoConsent}
                    onCheckedChange={(checked) => updateFormData('photoConsent', !!checked)}
                  />
                  <Label htmlFor="photoConsent" className="text-sm leading-relaxed">
                    I consent to my child being photographed/videographed for educational purposes and promotional materials.
                  </Label>
                </div>

                <div className="flex items-start space-x-3">
                  <Checkbox
                    id="medicalConsent"
                    checked={formData.medicalConsent}
                    onCheckedChange={(checked) => updateFormData('medicalConsent', !!checked)}
                  />
                  <Label htmlFor="medicalConsent" className="text-sm leading-relaxed">
                    I authorize Lucky Lane staff to seek emergency medical treatment for my child if I cannot be reached immediately.
                  </Label>
                </div>
              </div>
            </div>
          )}

          {/* Navigation Buttons */}
          <div className="flex justify-between pt-6">
            <Button
              variant="outline"
              onClick={prevStep}
              disabled={currentStep === 1}
            >
              <ChevronLeft className="w-4 h-4 mr-2" />
              Previous
            </Button>

            {currentStep < 4 ? (
              <Button onClick={nextStep}>
                Next Step
                <ChevronRight className="w-4 h-4 ml-2" />
              </Button>
            ) : (
              <Button 
                onClick={handleSubmit}
                className="bg-rainbow-green hover:bg-rainbow-green/90"
                disabled={!formData.termsAgreed || !formData.medicalConsent || !formData.photoConsent}
              >
                Submit Application
              </Button>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default AdmissionForm;