import { useState, useEffect } from "react";
import "./ContactSection.css";
import { Mail, Phone, MapPin, Send, Edit, Save, X, MessageCircle } from "lucide-react";
import emailjs from "@emailjs/browser";
import { useContent } from "../contexts/ContentContext";
import { addContactSubmission } from "../utils/firebase";

const ContactSection = () => {
  const { content: globalContent, updateContent } = useContent();
  const [isAdmin, setIsAdmin] = useState(false);
  const [isEditing, setIsEditing] = useState(false);

  const defaultContact = {
    email: "asadqayyum582@gmail.com",
    phone: "+92 348 813 1480",
    location: "Islamabad, Pakistan",
  };

  const content = { ...defaultContact, ...(globalContent.contact || {}) };
  const [editContent, setEditContent] = useState(content);

  // Form state
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [formStatus, setFormStatus] = useState<
    "idle" | "submitting" | "success" | "saved" | "error"
  >("idle");

  useEffect(() => {
    setIsAdmin(localStorage.getItem("portfolio_admin") === "true");
    setEditContent({ ...defaultContact, ...(globalContent.contact || {}) });
  }, [globalContent.contact]);

  const handleSave = async () => {
    await updateContent("contact", editContent);
    setIsEditing(false);
  };

  const handleCancel = () => {
    setEditContent(content);
    setIsEditing(false);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormStatus("submitting");

    const savedSubmission = addContactSubmission(formData).then(() => true).catch(() => false);

    try {
      const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID;
      const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
      const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;
      if (!serviceId || !templateId || !publicKey) {
        throw new Error("EmailJS is not configured. Add its Vite environment variables.");
      }

      await emailjs.send(serviceId, templateId, formData, { publicKey });
      await savedSubmission;
      setFormStatus("success");
      setFormData({ name: "", email: "", subject: "", message: "" });
      setTimeout(() => setFormStatus("idle"), 3000);
    } catch (error) {
      console.error("Failed to submit form:", error);
      const saved = await savedSubmission;
      setFormStatus(saved ? "saved" : "error");
      setTimeout(() => setFormStatus("idle"), 3000);
    }
  };

  return (
    <section id="contact" className="contact-section">
      {/* Left: Info */}
      <div
        className="contact-info animate-fade-in-left reveal-on-scroll"
        style={{ position: "relative" }}
      >
        {isAdmin && (
          <div
            className="admin-edit-control"
            style={{
              position: "absolute",
              top: 20,
              right: 20,
              borderTop: "none",
            }}
          >
            {isEditing ? (
              <div style={{ display: "flex", gap: "10px" }}>
                <button
                  className="edit-btn-dark"
                  style={{
                    background: "#2ecc71",
                    color: "white",
                    borderColor: "#2ecc71",
                  }}
                  onClick={handleSave}
                >
                  <Save size={16} /> Save
                </button>
                <button
                  className="edit-btn-dark"
                  style={{
                    background: "#e74c3c",
                    color: "white",
                    borderColor: "#e74c3c",
                  }}
                  onClick={handleCancel}
                >
                  <X size={16} /> Cancel
                </button>
              </div>
            ) : (
              <button
                className="edit-btn-dark"
                onClick={() => setIsEditing(true)}
              >
                <Edit size={16} /> Edit
              </button>
            )}
          </div>
        )}

        <span className="section-label">Contact Me</span>
        <div className="section-label-line" />
        <h2 className="section-title-serif">Have a Project in Mind? Let's Build It.</h2>
        <p className="contact-desc">
          <span className="availability-badge"><span aria-hidden="true" /> Open to new projects</span>
          Let's build something amazing together!
        </p>

        <div className="contact-items">
          <div className="contact-item">
            <div className="contact-item__icon">
              <Mail size={20} />
            </div>
            <div>
              <p className="contact-item__label">Email</p>
              {isEditing ? (
                <input
                  className="edit-input-small"
                  value={editContent.email}
                  onChange={(e) =>
                    setEditContent({ ...editContent, email: e.target.value })
                  }
                />
              ) : (
                <p className="contact-item__value">{content.email}</p>
              )}
            </div>
          </div>
          <a
            className="contact-item contact-whatsapp"
            href={`https://wa.me/${content.phone.replace(/\D/g, "")}`}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Contact Asad on WhatsApp"
          >
            <div className="contact-item__icon"><MessageCircle size={20} /></div>
            <div>
              <p className="contact-item__label">WhatsApp</p>
              <p className="contact-item__value">Message me on WhatsApp</p>
            </div>
          </a>
          <div className="contact-item">
            <div className="contact-item__icon">
              <Phone size={20} />
            </div>
            <div>
              <p className="contact-item__label">Phone</p>
              {isEditing ? (
                <input
                  className="edit-input-small"
                  value={editContent.phone}
                  onChange={(e) =>
                    setEditContent({ ...editContent, phone: e.target.value })
                  }
                />
              ) : (
                <p className="contact-item__value">{content.phone}</p>
              )}
            </div>
          </div>
          <div className="contact-item">
            <div className="contact-item__icon">
              <MapPin size={20} />
            </div>
            <div>
              <p className="contact-item__label">Location</p>
              {isEditing ? (
                <input
                  className="edit-input-small"
                  value={editContent.location}
                  onChange={(e) =>
                    setEditContent({ ...editContent, location: e.target.value })
                  }
                />
              ) : (
                <p className="contact-item__value">{content.location}</p>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Right: Form */}
      <div
        className="contact-form-wrap animate-fade-in-right reveal-on-scroll"
        style={{ animationDelay: "0.2s" }}
      >
        <form className="contact-form" onSubmit={handleSubmit}>
          <div className="form-row">
            <div className="form-group">
              <label className="form-label">Your Name</label>
              <input
                type="text"
                className="form-input"
                placeholder="John Doe"
                required
                value={formData.name}
                onChange={(e) =>
                  setFormData({ ...formData, name: e.target.value })
                }
              />
            </div>
            <div className="form-group">
              <label className="form-label">Your Email</label>
              <input
                type="email"
                className="form-input"
                placeholder="john@example.com"
                required
                value={formData.email}
                onChange={(e) =>
                  setFormData({ ...formData, email: e.target.value })
                }
              />
            </div>
          </div>
          <div className="form-group">
            <label className="form-label">Subject</label>
            <input
              type="text"
              className="form-input"
              placeholder="Project Inquiry"
              required
              value={formData.subject}
              onChange={(e) =>
                setFormData({ ...formData, subject: e.target.value })
              }
            />
          </div>
          <div className="form-group">
            <label className="form-label">Message</label>
            <textarea
              className="form-textarea"
              placeholder="Tell me about your project..."
              rows={5}
              required
              value={formData.message}
              onChange={(e) =>
                setFormData({ ...formData, message: e.target.value })
              }
            />
          </div>
          <button
            type="submit"
            className="btn-coral"
            disabled={formStatus === "submitting"}
          >
            {formStatus === "submitting" ? (
              "Sending..."
            ) : (
              <>
                Send Message <Send size={16} />
              </>
            )}
          </button>
          {formStatus === "success" && (
            <p className="form-success-message" role="status">
              Message sent successfully! I'll get back to you soon.
            </p>
          )}
          {formStatus === "saved" && (
            <p className="form-success-message" role="status">
              Your message was saved securely, but the email notification could not be sent. You can also reach me directly at {content.email} or on WhatsApp.
            </p>
          )}
          {formStatus === "error" && (
            <p className="form-error-message" role="alert">
              We couldn't send or save your message. Please contact me directly at {content.email} or on WhatsApp.
            </p>
          )}
        </form>
      </div>
    </section>
  );
};

export default ContactSection;
