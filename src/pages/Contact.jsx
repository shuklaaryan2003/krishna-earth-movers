import ContactSection from "../components/ContactSection";

function Contact() {
  return (
    <div style={{ 
      minHeight: 'calc(100vh - 64px)', 
      display: 'flex', 
      flexDirection: 'column',
      backgroundColor: 'inherit'
    }}>
      <div style={{ flex: '1', backgroundColor: 'inherit' }}>
        <ContactSection />
      </div>
    </div>
  );
}

export default Contact;
