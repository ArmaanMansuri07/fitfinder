import Navbar from "../../components/Navbar/Navbar";
import Footer from "../../components/Footer/Footer";
import "./Contact.css";

function Contact() {
  return (
    <>
      <Navbar />

      <section className="contact-page">

        <div className="contact-heading">

          <h1>Contact Us</h1>

          <p>
            Have questions or need help finding the perfect gym?
            We'd love to hear from you.
          </p>

        </div>

        <div className="contact-container">

          {/* Left Side */}

          <div className="contact-form">

            <h2>Send a Message</h2>

            <form>

              <input
                type="text"
                placeholder="Your Name"
              />

              <input
                type="email"
                placeholder="Email Address"
              />

              <input
                type="tel"
                placeholder="Phone Number"
              />

              <textarea
                rows="6"
                placeholder="Write your message..."
              ></textarea>

              <button type="submit">
                Send Message
              </button>

            </form>

          </div>

          {/* Right Side */}

          <div className="contact-info">

            <h2>Contact Information</h2>

            <div className="info-box">

              <h3>📍 Address</h3>

              <p>
                Mayur Vihar Phase 3,
                Delhi, India
              </p>

            </div>

            <div className="info-box">

              <h3>📞 Phone</h3>

              <p>+91 88021 14116</p>

            </div>

            <div className="info-box">

              <h3>✉ Email</h3>

              <p>armaanmansuri0707@gmail.com</p>

            </div>

            <div className="info-box">

              <h3>🕒 Working Hours</h3>

              <p>Monday - Sunday</p>

              <p>6:00 AM - 11:00 PM</p>

            </div>

          </div>

        </div>

      </section>

      <Footer />
    </>
  );
}

export default Contact;