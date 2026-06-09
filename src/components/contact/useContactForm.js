import { useState } from "react";
import { useTranslations, useLocale } from "next-intl";
import { toast } from "sonner";
import { isValidPhoneNumber } from "react-phone-number-input";

const API_BASE = process.env.NEXT_PUBLIC_API_BASE_URL || "https://hinet.testcode.tech/api/v1";

/**
 * Custom hook encapsulating contact form state, validation, and submission.
 * Keeps the Form component focused on rendering.
 */
export default function useContactForm() {
  const t = useTranslations("Contact");
  const locale = useLocale();

  const [formData, setFormData] = useState({ name: "", email: "", phone: "", service: "", message: "", website: "" });
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const validate = () => {
    const e = {};
    if (!formData.name.trim() || formData.name.trim().length < 2) e.name = t("form.errors.nameRequired");
    if (!formData.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) e.email = t("form.errors.emailInvalid");
    if (!formData.message.trim() || formData.message.trim().length < 10) e.message = t("form.errors.messageRequired");
    if (formData.phone && !isValidPhoneNumber(formData.phone)) e.phone = t("form.errors.phoneInvalid");
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleChange = (ev) => {
    const { id, value } = ev.target;
    setFormData((p) => ({ ...p, [id]: value }));
    if (errors[id]) setErrors((p) => ({ ...p, [id]: undefined }));
  };

  const setPhone = (value) => {
    setFormData((p) => ({ ...p, phone: value || "" }));
    if (errors.phone) setErrors((p) => ({ ...p, phone: undefined }));
  };

  const handleSubmit = async (ev) => {
    ev.preventDefault();
    if (!validate()) return;
    setIsSubmitting(true);
    try {
      const message = formData.service
        ? `Service of Interest: ${formData.service}\n\n${formData.message.trim()}`
        : formData.message.trim();
      const res = await fetch(`${API_BASE}/contact`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: formData.name.trim(),
          email: formData.email.trim().toLowerCase(),
          phone: formData.phone.trim() || undefined,
          message,
          website: formData.website || undefined,
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data?.error?.message || "Something went wrong");
      setIsSubmitted(true);
      setFormData({ name: "", email: "", phone: "", service: "", message: "", website: "" });
      toast.success(t("form.success"));
    } catch (err) {
      toast.error(err.message?.includes("Too many") ? t("form.errors.tooMany") : err.message || t("form.errors.generic"));
    } finally {
      setIsSubmitting(false);
    }
  };

  return { formData, errors, isSubmitting, isSubmitted, setIsSubmitted, locale, handleChange, setPhone, handleSubmit, t };
}
