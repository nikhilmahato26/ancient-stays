import PageHeader from '../components/ui/PageHeader';
import ContactForm from '../components/home/ContactForm';
import FAQ from '../components/home/FAQ';

export default function Contact() {
  return (
    <>
      <PageHeader
        crumb="Contact"
        title="Let's plan your escape"
        subtitle="Tell us where you'd love to go — our travel designers reply within hours."
        image="https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?auto=format&fit=crop&w=1920&q=80"
      />
      <ContactForm />
      <FAQ />
    </>
  );
}
