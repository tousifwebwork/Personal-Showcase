import axios from "axios";
import React, { useState } from "react";
import { Mail, MapPin, Send, CheckCircle2 } from "lucide-react";
import API from "../../api/api";
import toast from "react-hot-toast";

const CONTACT_INFO = [
  {
    icon: Mail,
    label: "Email",
    value: "mohammadtousif9843@gmail.com",
  },
  {
    icon: MapPin,
    label: "Location",
    value: "Goa, India",
  },
];

const SOCIALS = [
  {
    href: "#",
    label: "LinkedIn",
    icon: LinkedInIcon,
  },
  {
    href: "#",
    label: "GitHub",
    icon: GitHubIcon,
  },
  {
    href: "#",
    label: "Instagram",
    icon: InstagramIcon,
  },
  {
    href: "#",
    label: "Facebook",
    icon: FacebookIcon,
  },
];

export default function ContactSection() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const [status, setStatus] = useState("idle");
  const [focusedField, setFocusedField] = useState(null);

  const handleChange = (field) => (e) => {
    setForm((prev) => ({
      ...prev,
      [field]: e.target.value,
    }));
  };

 const handleSubmit = async (e) => {
  e.preventDefault();

  if (!form.name || !form.email || !form.subject || !form.message) {
     toast.error("Please fill in all fields.");
     return;
  }

  setStatus("submitting");

  try {
    const response = await axios.post(
      `${API}/api/email/send`,
      {
        name: form.name,
        email: form.email,
        subject: form.subject,
        message: form.message,
      }
    );

     if (response.data.success) {
        toast.success("Message sent successfully!");
        setForm({   name: "", email: "",  subject: "",   message: "", });
        setStatus("idle");
      }

  } catch (error) {
    console.error("Email error:", error);
    toast.error("Failed to send message. Please try again.");
    setStatus("idle");

    alert("Failed to send message. Please try again.");
  }
};

  return (
    <section
      id="contact"
      className="relative space-y-10 mt-30"
    >

      {/* Background Effects */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden rounded-3xl">

        <div className="contact-orb absolute top-0 right-0 w-96 h-96 rounded-full bg-rose-600/15 blur-3xl" />

        <div className="contact-orb-2 absolute bottom-0 left-0 w-96 h-96 rounded-full bg-orange-500/15 blur-3xl" />

      </div>


      <div className="glass-panel rounded-3xl p-8 md:p-14 shadow-2xl relative overflow-hidden">

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">


          {/* Contact Information */}
          <div className="lg:col-span-5 space-y-8">

            <div className="space-y-3">

              <span className="text-xs font-black uppercase tracking-widest text-orange-500">
                Get In Touch
              </span>

              <h2 className="text-4xl md:text-6xl font-extrabold tracking-tight text-white leading-tight">
                Let's Build
                <br />
                Something Great
              </h2>

              <p className="text-neutral-400 font-medium leading-relaxed max-w-md">
                Have a project idea, internship opportunity, or collaboration
                in mind? Feel free to reach out. I'm always interested in
                building useful products and exploring new opportunities.
              </p>

            </div>


            {/* Contact Details */}
            <div className="space-y-3">

              {CONTACT_INFO.map((item) => {

                const Icon = item.icon;

                return (
                  <div
                    key={item.label}
                    className="hover-target flex items-center gap-4 p-4 rounded-2xl bg-white/2 border border-white/5 hover:border-orange-500/30 transition-colors"
                  >

                    <div className="w-10 h-10 rounded-xl bg-linear-to-br from-orange-500 to-rose-600 flex items-center justify-center shrink-0">

                      <Icon className="w-4 h-4 text-white" />

                    </div>

                    <div>

                      <p className="text-[11px] font-black uppercase tracking-widest text-neutral-500">
                        {item.label}
                      </p>

                      <p className="text-sm font-semibold text-neutral-200">
                        {item.value}
                      </p>

                    </div>

                  </div>
                );

              })}

            </div>


            {/* Social Links */}
            <div className="flex items-center justify-center gap-5 pt-2">

             {SOCIALS.map(({ icon: Icon, href, label }) => (
  <a
    key={label}
    href={href}
    target="_blank"
    rel="noopener noreferrer"
    aria-label={label}
    className="hover-target w-10 h-10 rounded-full flex items-center justify-center bg-white/3 border border-white/5 text-neutral-400 hover:text-white hover:border-orange-500/30 hover:bg-orange-500/10 transition-all"
  >
    <Icon className="w-4 h-4" />
  </a>
))}

            </div>

          </div>


          {/* Contact Form */}
          <div className="lg:col-span-7">

            <form
              onSubmit={handleSubmit}
              className="p-6 md:p-8 rounded-2xl bg-neutral-900/40 border border-white/5 space-y-5"
            >

              {/* Name + Email */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

                <Field
                  label="Name"
                  value={form.name}
                  onChange={handleChange("name")}
                  onFocus={() => setFocusedField("name")}
                  onBlur={() => setFocusedField(null)}
                  focused={focusedField === "name"}
                  placeholder="Your Name"
                />

                <Field
                  label="Email"
                  type="email"
                  value={form.email}
                  onChange={handleChange("email")}
                  onFocus={() => setFocusedField("email")}
                  onBlur={() => setFocusedField(null)}
                  focused={focusedField === "email"}
                  placeholder="your@email.com"
                />

              </div>


              {/* Subject */}
              <Field
                label="Subject"
                value={form.subject}
                onChange={handleChange("subject")}
                onFocus={() => setFocusedField("subject")}
                onBlur={() => setFocusedField(null)}
                focused={focusedField === "subject"}
                placeholder="Project / Internship / Collaboration"
              />


              {/* Message */}
              <div className="space-y-2">

                <label className="text-xs font-bold uppercase tracking-wider text-neutral-400">
                  Message
                </label>

                <textarea
                  rows={5}
                  value={form.message}
                  onChange={handleChange("message")}
                  onFocus={() => setFocusedField("message")}
                  onBlur={() => setFocusedField(null)}
                  placeholder="Tell me about your project, opportunity, or idea..."
                  className={`hover-target w-full resize-none rounded-xl bg-white/3 border px-4 py-3 text-sm text-white placeholder:text-neutral-500 outline-none transition-all ${
                    focusedField === "message"
                      ? "border-orange-500/50 shadow-lg shadow-orange-500/10"
                      : "border-white/10"
                  }`}
                />

              </div>


              {/* Submit */}
              <button
                type="submit"
                disabled={status === "submitting"}
                className="hover-target w-full md:w-auto inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-full bg-linear-to-r from-orange-500 to-rose-600 text-white font-bold text-sm tracking-wide shadow-lg hover:shadow-orange-500/40 hover:-translate-y-0.5 transition-all disabled:opacity-70 disabled:hover:translate-y-0"
              >

                {status === "idle" && (
                  <>
                    <span>Send Message</span>
                    <Send className="w-4 h-4" />
                  </>
                )}

                {status === "submitting" && (
                  <>
                    <span className="w-4 h-4 rounded-full border-2 border-white/40 border-t-white animate-spin" />
                    <span>Sending...</span>
                  </>
                )}

                {status === "success" && (
                  <>
                    <span>Message Sent</span>
                    <CheckCircle2 className="w-4 h-4" />
                  </>
                )}

              </button>

            </form>

          </div>

        </div>

      </div>


      {/* Animations */}
      <style>{`
        @keyframes contactOrb {
          0%, 100% {
            transform: translate(0, 0);
          }

          50% {
            transform: translate(-30px, 20px);
          }
        }

        @keyframes contactOrb2 {
          0%, 100% {
            transform: translate(0, 0);
          }

          50% {
            transform: translate(30px, -20px);
          }
        }

        .contact-orb {
          animation: contactOrb 10s ease-in-out infinite;
        }

        .contact-orb-2 {
          animation: contactOrb2 12s ease-in-out infinite;
        }
      `}</style>

    </section>
  );
}


function Field({
  label,
  value,
  onChange,
  onFocus,
  onBlur,
  focused,
  placeholder,
  type = "text",
}) {
  return (
    <div className="space-y-2">

      <label className="text-xs font-bold uppercase tracking-wider text-neutral-400">
        {label}
      </label>

      <input
        type={type}
        value={value}
        onChange={onChange}
        onFocus={onFocus}
        onBlur={onBlur}
        placeholder={placeholder}
        className={`hover-target w-full rounded-xl bg-white/3 border px-4 py-3 text-sm text-white placeholder:text-neutral-500 outline-none transition-all ${
          focused
            ? "border-orange-500/50 shadow-lg shadow-orange-500/10"
            : "border-white/10"
        }`}
      />

    </div>
  );
}


function LinkedInIcon(props) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      {...props}
    >
      <path d="M6.94 6.5A1.94 1.94 0 1 1 3.06 6.5a1.94 1.94 0 0 1 3.88 0ZM3.5 8.75h3v11.75h-3V8.75Zm5.25 0h2.87v1.6h.04c.4-.75 1.38-1.54 2.84-1.54 3.04 0 3.6 2 3.6 4.6v7.09h-3V13.2c0-1.34-.03-3.06-1.86-3.06-1.86 0-2.14 1.45-2.14 2.96v7.4h-3V8.75Z" />
    </svg>
  );
}


function GitHubIcon(props) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      {...props}
    >
      <path d="M12 .5A11.5 11.5 0 0 0 8.36 22.91c.58.11.79-.25.79-.56v-2.18c-3.22.7-3.9-1.55-3.9-1.55-.53-1.34-1.3-1.7-1.3-1.7-1.05-.72.08-.71.08-.71 1.16.08 1.77 1.2 1.77 1.2 1.04 1.77 2.72 1.26 3.39.96.1-.75.41-1.26.74-1.55-2.57-.29-5.27-1.29-5.27-5.73 0-1.27.45-2.3 1.19-3.11-.12-.29-.52-1.47.11-3.07 0 0 .97-.31 3.17 1.19a10.96 10.96 0 0 1 5.77 0c2.2-1.5 3.17-1.19 3.17-1.19.63 1.6.23 2.78.11 3.07.74.81 1.19 1.84 1.19 3.11 0 4.45-2.71 5.43-5.29 5.72.42.36.79 1.08.79 2.18v3.23c0 .31.21.67.8.56A11.5 11.5 0 0 0 12 .5Z" />
    </svg>
  );
}


function InstagramIcon(props) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
}

function FacebookIcon(props) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      {...props}
    >
      <path d="M13.5 21v-8h2.75l.5-3h-3.25V8.05c0-.87.29-1.55 1.6-1.55h1.7V3.8c-.3-.04-1.34-.13-2.55-.13-2.52 0-4.25 1.54-4.25 4.38V10H7.75v3H10v8h3.5Z" />
    </svg>
  );
}