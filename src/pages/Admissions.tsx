import AdmissionForm from '@/components/AdmissionForm';

const Admissions = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-rainbow-pink/5 via-rainbow-blue/5 to-rainbow-green/5">
      <div className="pt-20 pb-12">
        <AdmissionForm />
      </div>
    </div>
  );
};

export default Admissions;