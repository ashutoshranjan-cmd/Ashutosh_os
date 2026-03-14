import React, { useState } from "react";
import emailjs from "@emailjs/browser";
import { Send} from "lucide-react";

export function EmailApp() {

  const [form, setForm] = useState({
    name: "",
    email: "",
    subject: "",
    message: ""
  });

  const [sending, setSending] = useState(false);
  const [status, setStatus] = useState("");

  const handleChange = (e) => {
    setForm(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  const sendEmail = async (e) => {

    e.preventDefault();

    if (!form.name || !form.email || !form.message) {
      setStatus("⚠ Please fill all required fields.");
      return;
    }

    setSending(true);
    setStatus("");

    try {

      await emailjs.send(
        import.meta.env.VITE_EMAILJS_SERVICE,
        import.meta.env.VITE_EMAILJS_TEMPLATE,
        {
          from_name: form.name,
          from_email: form.email,
          subject: form.subject,
          message: form.message
        },
        import.meta.env.VITE_EMAILJS_PUBLIC
      );

      setStatus("✅ Message sent successfully!");

      setForm({
        name: "",
        email: "",
        subject: "",
        message: ""
      });

    } catch (error) {

      console.error(error);
      setStatus("❌ Failed to send message.");

    }

    setSending(false);

  };

  return (

    <div className="flex justify-center items-center h-full bg-[#0b0f1a] p-8">

      {/* Compose Window */}

      <div className="w-full max-w-2xl bg-[#111827] rounded-xl border border-gray-700 shadow-2xl">

        {/* Header */}

        <div className="flex items-center justify-between px-4 py-3 border-b border-gray-700 bg-[#1f2937] rounded-t-xl">

          <span className="text-sm font-semibold text-gray-200 tracking-wide">
            Get in touch 
          </span>

        </div>


        {/* Form */}

        <form onSubmit={sendEmail} className="flex flex-col">

          <input
            name="name"
            value={form.name}
            onChange={handleChange}
            placeholder="Your Name"
            required
            className="bg-transparent px-4 py-3 border-b border-gray-700 text-gray-200 outline-none focus:bg-[#0f172a]"
          />

          <input
            name="email"
            value={form.email}
            onChange={handleChange}
            type="email"
            placeholder="Your Email"
            required
            className="bg-transparent px-4 py-3 border-b border-gray-700 text-gray-200 outline-none focus:bg-[#0f172a]"
          />

          <input
            name="subject"
            value={form.subject}
            onChange={handleChange}
            placeholder="Subject"
            className="bg-transparent px-4 py-3 border-b border-gray-700 text-gray-200 outline-none focus:bg-[#0f172a]"
          />

          <textarea
            name="message"
            value={form.message}
            onChange={handleChange}
            placeholder="Write your message..."
            rows={8}
            required
            className="bg-transparent px-4 py-4 text-gray-200 outline-none resize-none focus:bg-[#0f172a]"
          />


          {/* Footer */}

          <div className="flex items-center justify-between px-4 py-3 border-t border-gray-700">

            <button
              type="submit"
              disabled={sending}
              className="flex items-center gap-2 bg-blue-600 text-white px-5 py-2 rounded-lg hover:bg-blue-700 transition disabled:opacity-50"
            >

              <Send size={16} />

              {sending ? "Sending..." : "Send"}

            </button>

            {status && (
              <span className="text-sm text-gray-400">
                {status}
              </span>
            )}

          </div>

        </form>

      </div>

    </div>

  );

}