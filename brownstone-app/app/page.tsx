import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Philosophy from "@/components/Philosophy";
import SelectionProcess from "@/components/SelectionProcess";
import ContactForm from "@/components/ContactForm";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Philosophy />
        <SelectionProcess />
        <ContactForm />
        <Footer />
      </main>
    </>
  );
}
