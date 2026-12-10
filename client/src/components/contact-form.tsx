import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { Button } from "@/components/ui/button";
import { apiUrl } from "@/lib/api-url";
import { contactSchema, type ContactValues } from "@/lib/contact-schema";
import { useSiteStore } from "@/store/site-store";
import { playUiSound } from "@/lib/sound";

type ApiResponse = { message?: string; notification?: string };

export function ContactForm() {
  const setContactActivity = useSiteStore((state) => state.setContactActivity);
  const triggerContactBurst = useSiteStore((state) => state.triggerContactBurst);
  const status = useSiteStore((state) => state.contactStatus);
  const setStatus = useSiteStore((state) => state.setContactStatus);
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactValues>({
    resolver: zodResolver(contactSchema),
    defaultValues: { name: "", email: "", projectType: "Business website", budget: "Not sure", project: "", website: "" },
  });
  async function submit(values: ContactValues) {
    setStatus({ kind: "sending", message: "Sending your note..." });
    try {
      const response = await fetch(apiUrl("/api/contact"), {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      const result = (await response.json()) as ApiResponse;
      if (!response.ok) {
        setStatus({ kind: "error", message: result.message ?? "Your message could not be sent." });
        return;
      }

      reset();
      setContactActivity(0);
      triggerContactBurst();
      playUiSound(720);
      setStatus({
        kind: "success",
        message: result.message ?? "Thanks. Your message has been received.",
      });
    } catch (error) {
      setStatus({
        kind: "error",
        message: error instanceof Error ? error.message : "The contact service is unavailable.",
      });
    }
  }

  return (
    <form className="contact-form" onSubmit={handleSubmit(submit)} noValidate>
      <div className="form-grid">
        <label className="form-field">
          <span>Your name</span>
          <input
            id="contact-name"
            type="text"
            inputMode="text"
            autoComplete="name"
            {...register("name")}
            aria-invalid={Boolean(errors.name)}
          />
          {errors.name && <span className="field-error">{errors.name.message}</span>}
        </label>
        <label className="form-field">
          <span>Email address</span>
          <input
            type="email"
            inputMode="email"
            autoComplete="email"
            {...register("email")}
            aria-invalid={Boolean(errors.email)}
          />
          {errors.email && <span className="field-error">{errors.email.message}</span>}
        </label>
      </div>
      <div className="form-grid">
        <label className="form-field">
          <span>Project type</span>
          <select {...register("projectType")} defaultValue="Business website">
            <option>Business website</option>
            <option>Web application</option>
            <option>CRM</option>
            <option>SaaS</option>
            <option>API integration</option>
            <option>Maintenance</option>
            <option>Other</option>
          </select>
        </label>
        <label className="form-field">
          <span>Budget <small>(optional)</small></span>
          <select {...register("budget")} defaultValue="Not sure">
            <option>Not sure</option>
            <option>Under ₹25k</option>
            <option>₹25k–₹50k</option>
            <option>₹50k–₹1 lakh</option>
            <option>₹1 lakh+</option>
          </select>
        </label>
      </div>
      <label className="form-field">
        <span>A little about your project</span>
        <textarea
          rows={5}
          maxLength={3000}
          {...register("project", {
            onChange: (event) => setContactActivity(Math.min(event.target.value.length / 300, 1)),
          })}
          aria-invalid={Boolean(errors.project)}
        />
        {errors.project && <span className="field-error">{errors.project.message}</span>}
      </label>
      <label className="honeypot" aria-hidden="true" tabIndex={-1}>
        <span>Website</span>
        <input tabIndex={-1} autoComplete="off" {...register("website")} />
      </label>
      <div className="form-submit-row">
        <Button type="submit" disabled={isSubmitting}>
          {isSubmitting ? "Sending..." : "Send your note"} <span aria-hidden="true">↗</span>
        </Button>
        <p className={`form-status form-status-${status.kind}`} role="status" aria-live="polite">
          {status.message}
        </p>
      </div>
      <p className="form-privacy">Your details are used to respond to this enquiry.</p>
    </form>
  );
}
