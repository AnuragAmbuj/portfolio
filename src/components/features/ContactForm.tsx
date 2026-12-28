"use client";

import { useState } from "react";
import { Send, Loader2, CheckCircle, XCircle } from "lucide-react";

export default function ContactForm() {
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState("");
  const [messageLength, setMessageLength] = useState(0);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus("loading");
    setErrorMessage("");

    const formData = new FormData(e.currentTarget);
    const data = {
      name: formData.get("name"),
      email: formData.get("email"),
      subject: formData.get("subject"),
      message: formData.get("message"),
    };

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || "Failed to send message");
      }

      setStatus("success");
      (e.target as HTMLFormElement).reset();
      setMessageLength(0);
    } catch (error) {
      console.error(error);
      setStatus("error");
      setErrorMessage(
        error instanceof Error ? error.message : "Something went wrong. Please try again later."
      );
    }
  };

  return (
    <section className="max-w-[1280px] mx-auto px-5 md:px-10 py-16 md:py-24">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
        <div className="lg:col-span-5 space-y-5">
          <p className="font-mono text-[11px] font-medium tracking-[0.14em] uppercase text-primary">
            Contact / Inbox
          </p>
          <h1 className="font-serif text-4xl sm:text-6xl font-normal tracking-[-0.025em] text-foreground">
            Get in touch
          </h1>
          <p className="text-[15.5px] text-muted-foreground leading-[1.65] max-w-md">
            Have a project in mind or just want to say hi? Questions about a system, or want to
            talk architecture? The inbox is open.
          </p>

          <div className="pt-4 space-y-2.5 font-mono text-[12px] font-medium text-foreground">
            <div>
              <a
                href="https://github.com/AnuragAmbuj"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-primary transition-colors"
              >
                GitHub &rarr; github.com/AnuragAmbuj
              </a>
            </div>
            <div>
              <a
                href="https://www.linkedin.com/in/anuragambuj/"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-primary transition-colors"
              >
                LinkedIn &rarr; linkedin.com/in/anuragambuj
              </a>
            </div>
            <div>
              <a
                href="https://x.com/nikallus"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-primary transition-colors"
              >
                X &rarr; x.com/nikallus
              </a>
            </div>
          </div>
        </div>

        <div className="lg:col-span-7">
          <form
            onSubmit={handleSubmit}
            className="rounded-xl bg-card elev-md p-7 sm:p-9 space-y-5"
          >
            <div className="space-y-1.5">
              <label
                htmlFor="name"
                className="font-mono text-[10px] font-medium tracking-[0.12em] uppercase text-muted-foreground"
              >
                Name
              </label>
              <input
                type="text"
                id="name"
                name="name"
                placeholder="John Doe"
                required
                disabled={status === "loading"}
                className="w-full h-11 px-3.5 rounded-lg bg-background text-[13.5px] text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-1 focus:ring-primary/50"
              />
            </div>

            <div className="space-y-1.5">
              <label
                htmlFor="email"
                className="font-mono text-[10px] font-medium tracking-[0.12em] uppercase text-muted-foreground"
              >
                Email
              </label>
              <input
                type="email"
                id="email"
                name="email"
                placeholder="john@example.com"
                required
                disabled={status === "loading"}
                className="w-full h-11 px-3.5 rounded-lg bg-background text-[13.5px] text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-1 focus:ring-primary/50"
              />
            </div>

            <div className="space-y-1.5">
              <label
                htmlFor="subject"
                className="font-mono text-[10px] font-medium tracking-[0.12em] uppercase text-muted-foreground"
              >
                Subject
              </label>
              <input
                type="text"
                id="subject"
                name="subject"
                placeholder="Project Inquiry"
                required
                disabled={status === "loading"}
                className="w-full h-11 px-3.5 rounded-lg bg-background text-[13.5px] text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-1 focus:ring-primary/50"
              />
            </div>

            <div className="space-y-1.5">
              <div className="flex items-center justify-between">
                <label
                  htmlFor="message"
                  className="font-mono text-[10px] font-medium tracking-[0.12em] uppercase text-muted-foreground"
                >
                  Message
                </label>
                <span
                  className={`font-mono text-[10px] ${
                    messageLength >= 255 ? "text-destructive" : "text-muted-foreground"
                  }`}
                >
                  {messageLength}/255
                </span>
              </div>
              <textarea
                id="message"
                name="message"
                rows={4}
                maxLength={255}
                required
                disabled={status === "loading"}
                onChange={(e) => setMessageLength(e.target.value.length)}
                placeholder="Tell me about your project..."
                className="w-full px-3.5 py-3 rounded-lg bg-background text-[13.5px] text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-1 focus:ring-primary/50 resize-y"
              />
            </div>

            <button
              type="submit"
              disabled={status === "loading" || status === "success"}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-primary text-primary-foreground text-[13px] font-medium elev-sm hover:opacity-90 transition-opacity disabled:opacity-60"
            >
              {status === "loading" ? (
                <>
                  <span>Sending...</span>
                  <Loader2 className="animate-spin" size={16} />
                </>
              ) : status === "success" ? (
                <>
                  <span>Sent!</span>
                  <CheckCircle size={16} />
                </>
              ) : status === "error" ? (
                <>
                  <span>Retry</span>
                  <XCircle size={16} />
                </>
              ) : (
                <>
                  <span>Send Message</span>
                  <Send size={14} />
                </>
              )}
            </button>

            {status === "error" && (
              <p className="text-destructive text-sm pt-1">{errorMessage}</p>
            )}
            {status === "success" && (
              <p className="text-[#3D6B52] dark:text-[#5D9B79] text-sm pt-1">
                Message sent successfully!
              </p>
            )}
          </form>
        </div>
      </div>
    </section>
  );
}
