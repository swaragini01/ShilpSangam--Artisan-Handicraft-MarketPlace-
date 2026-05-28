import { Mail, MapPin, Phone } from "lucide-react";

export default function Contact() {
  return (
    <section className="section">
      <div className="section-heading">
        <span className="eyebrow">Contact</span>
        <h1>We are here for buyers, artisans, and craft partners</h1>
        <p>Reach out for order help, artisan onboarding, marketplace support, partnerships, or product questions.</p>
      </div>
      <div className="contact-layout">
        <div className="dashboard-panel">
          <h2>Contact Details</h2>
          <p><Mail size={16} /> support@shilpsangam.in</p>
          <p><Phone size={16} /> +91 98765 43210</p>
          <p><MapPin size={16} /> Hyderabad, Telangana, India</p>
        </div>
        <form className="dashboard-panel contact-form" onSubmit={(event) => { event.preventDefault(); alert("Thank you. We will contact you soon."); }}>
          <h2>Send a Message</h2>
          <label>Name<input required placeholder="Your name" /></label>
          <label>Email<input required type="email" placeholder="you@example.com" /></label>
          <label>Message<textarea required placeholder="Tell us how we can help" /></label>
          <button className="primary-button">Submit</button>
        </form>
      </div>
    </section>
  );
}
