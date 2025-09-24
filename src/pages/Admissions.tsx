import Header from '@/components/Header';
import AdmissionsForm from '@/components/AdmissionsForm';
import Footer from '@/components/Footer';
import WhatsAppButton from '@/components/WhatsAppButton';

const Admissions = () => {
  return (
    <div className="min-h-screen">
      <Header />
      <main>
        <div className="pt-24">
          <AdmissionsForm />
        </div>
      </main>
      <Footer />
      <WhatsAppButton />
    </div>
  );
};

export default Admissions;
