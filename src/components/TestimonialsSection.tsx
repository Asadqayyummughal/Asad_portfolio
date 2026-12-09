import { useState, useEffect, useRef } from "react";
import "./TestimonialsSection.css";
import { Check, MessageSquareQuote } from "lucide-react";

interface Testimonial {
  id: number;
  name: string;
  role: string;
  content: string;
  avatar: string;
  verified?: boolean;
  previewOnly?: boolean;
}

const TestimonialsSection = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const [displayedTestimonials, setTestimonials] = useState<Testimonial[]>([
    {
      id: -1,
      name: "Daniel Roberts",
      role: "Startup Founder",
      content:
        "Asad did an excellent job turning our ideas into a functional web application. His technical expertise, attention to detail, and communication made the entire development process smooth.",
      avatar: "",
      previewOnly: false,
    },
    {
      id: -2,
      name: "Michael Anderson",
      role: "Business Owner",
      content:
        "Working with Asad was a great experience. He understood our requirements quickly and delivered a clean, responsive, and user-friendly solution. Highly appreciated his dedication.",
      avatar: "",
      previewOnly: false,
    },
    {
      id: -3,
      name: "James Wilson",
      role: "Product Manager",
      content:
        "Asad has strong full-stack development skills and a great problem-solving mindset. He handled complex requirements efficiently and consistently maintained high code quality.",
      avatar: "",
      previewOnly: false,
    },
  ]);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [content, setContent] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitMessage, setSubmitMessage] = useState("");

  const fetchTestimonials = async () => {
    try {
      const fetchUrl = import.meta.env.PROD
        ? `${import.meta.env.BASE_URL}data.json`
        : "http://localhost:3001/api/testimonials";
      const res = await fetch(fetchUrl);
      if (!res.ok) throw new Error("Server returned error");
      const data = await res.json();

      const testimonialsData: Testimonial = import.meta.env.PROD
        ? data.testimonials
        : data;
      if (Array.isArray(testimonialsData)) {
        if (testimonialsData.length > 0) {
          setTestimonials((testimonials) => [
            ...testimonials,
            testimonialsData,
          ]);
        }
      }
    } catch (err) {
      console.error("Failed to fetch testimonials", err);
    }
  };

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15, rootMargin: "0px 0px -40px 0px" },
    );

    section
      .querySelectorAll(".reveal-on-scroll")
      .forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, [displayedTestimonials]);

  useEffect(() => {
    void fetchTestimonials();
    const refreshApprovedTestimonials = () => void fetchTestimonials();
    window.addEventListener(
      "portfolio-testimonials-updated",
      refreshApprovedTestimonials,
    );
    return () =>
      window.removeEventListener(
        "portfolio-testimonials-updated",
        refreshApprovedTestimonials,
      );
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isSubmitting) return;

    if (import.meta.env.PROD) {
      setSubmitMessage(
        "Note: Submissions are disabled on the live demo. This feature requires a backend server.",
      );
      return;
    }

    setIsSubmitting(true);
    setSubmitMessage("");

    try {
      const res = await fetch("http://localhost:3001/api/testimonials", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, content }),
      });

      if (res.ok) {
        setSubmitMessage(
          "Thanks! Your testimonial was sent for review and will appear after approval.",
        );
        setName("");
        setEmail("");
        setContent("");
      } else {
        const errorData = await res.json();
        setSubmitMessage(errorData.error || "Failed to add testimonial.");
      }
    } catch (err) {
      setSubmitMessage("Could not connect to server.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section
      ref={sectionRef}
      id="testimonials"
      className="testimonials-section"
    >
      {/* Header */}
      <div className="testimonials-header reveal-on-scroll">
        <div>
          <span className="section-label">Client Feedback</span>
          <div className="section-label-line" />
          <h2 className="section-title-serif">
            What People
            <br />
            Say About Me
          </h2>
        </div>
        {/* <div className="testimonials-header__right">
          <p className="testimonials-intro">
            Have we worked together? I’d love to hear about your experience. You
            can leave genuine feedback below.
          </p>
        </div> */}
      </div>

      {/* Cards */}
      <div className="testimonials-grid">
        {displayedTestimonials.map((t, index) => (
          <article
            key={t.id}
            className="testimonial-card reveal-on-scroll"
            style={{ transitionDelay: `${index * 150}ms` }}
          >
            <div className="tcard-top">
              <div className="tcard-quote">
                <MessageSquareQuote size={25} aria-hidden="true" />
              </div>
              <span className="tcard-number">
                {t.previewOnly && (
                  <span className="testimonial-preview-label">Preview</span>
                )}
                {String(index + 1).padStart(2, "0")}
              </span>
            </div>
            <p className="tcard-content">&ldquo;{t.content}&rdquo;</p>
            <div className="tcard-divider" />
            <div className="tcard-author">
              <div className="tcard-avatar" aria-hidden="true">
                {t.name
                  .trim()
                  .split(/\s+/)
                  .slice(0, 2)
                  .map((part) => part[0]?.toUpperCase())
                  .join("")}
              </div>
              <div className="tcard-author-info">
                <p className="tcard-name">
                  {t.name}
                  {t.verified && (
                    <span className="verified-badge" title="Verified Client">
                      <Check size={12} />
                    </span>
                  )}
                </p>
                <span className="tcard-role">{t.role}</span>
              </div>
            </div>
          </article>
        ))}
        {displayedTestimonials.length === 0 && (
          <p className="testimonials-empty">
            No testimonials have been published yet.
          </p>
        )}
      </div>

      {/* Add Testimonial Form */}
      <div className="testimonial-form-container reveal-on-scroll">
        <h3 className="testimonial-form-title">Leave a Testimonial</h3>
        <p className="testimonial-review-note">
          Every submission is reviewed before it appears on the portfolio.
        </p>
        <form className="testimonial-form" onSubmit={handleSubmit}>
          <div className="testimonial-form-row">
            <input
              type="text"
              placeholder="Your Name"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="form-input"
            />
            <input
              type="email"
              placeholder="Your Email (used for your Gravatar photo)"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="form-input"
            />
          </div>
          <textarea
            placeholder="What was it like working together?"
            required
            value={content}
            onChange={(e) => setContent(e.target.value)}
            className="form-textarea"
            rows={4}
          />
          <div className="testimonial-form-footer">
            <button type="submit" className="btn-coral" disabled={isSubmitting}>
              {isSubmitting ? "Submitting..." : "Submit Testimonial"}
            </button>
            {submitMessage && (
              <span className="submit-message">{submitMessage}</span>
            )}
          </div>
        </form>
      </div>
    </section>
  );
};

export default TestimonialsSection;
