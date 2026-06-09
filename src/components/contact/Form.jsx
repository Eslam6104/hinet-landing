"use client";

import PhoneInput from "react-phone-number-input";
import "react-phone-number-input/style.css";
import "./contact.css";
import useContactForm from "./useContactForm";

const SERVICE_OPTIONS = ["api", "affiliate"];

function TextField({ id, label, type = "text", value, error, placeholder, disabled, onChange }) {
  return (
    <div className="field">
      <label htmlFor={id} className="block text-sm font-medium text-gray-700 mb-1.5">{label}</label>
      <input type={type} id={id} value={value} onChange={onChange} placeholder={placeholder} disabled={disabled} className={`w-full px-4 py-2.5 rounded-lg border focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all placeholder:text-gray-400 ${error ? "border-red-400" : "border-gray-200"}`} />
      {error && <p className="text-xs text-red-500 mt-1">{error}</p>}
    </div>
  );
}

export default function Form({ variant = "default" }) {
  const { formData, errors, isSubmitting, isSubmitted, setIsSubmitted, locale, handleChange, setPhone, handleSubmit, t } = useContactForm();
  const isBusiness = variant === "business";
  const labels = isBusiness
    ? {
        name: t("form.business.companyName.lbl"),
        email: t("form.business.email.lbl"),
        message: t("form.business.message.lbl"),
        service: t("form.business.service.lbl"),
      }
    : {
        name: t("form.name.lbl"),
        email: t("form.email.lbl"),
        message: t("form.message.lbl"),
      };

  if (isSubmitted) {
    return (
      <div className="contact-form text-center py-12">
        <div className="text-5xl mb-4">&#10003;</div>
        <h3 className="text-xl font-bold text-gray-800 mb-2">{t("form.successTitle")}</h3>
        <p className="text-gray-500 mb-6">{t("form.successDesc")}</p>
        <button type="button" onClick={() => setIsSubmitted(false)} className="submit-btn inline-block">{t("form.sendAnother")}</button>
      </div>
    );
  }

  return (
    <form className="contact-form" onSubmit={handleSubmit} noValidate>
      <div style={{ position: "absolute", left: "-9999px", opacity: 0, height: 0, overflow: "hidden" }} aria-hidden="true">
        <input type="text" name="website" id="website" tabIndex={-1} autoComplete="off" value={formData.website} onChange={handleChange} />
      </div>

      <div className="form-grid">
        <div className="inputs-col">
          <TextField id="name" label={labels.name} value={formData.name} error={errors.name} placeholder={t("form.name.placeholder")} disabled={isSubmitting} onChange={handleChange} />
          <TextField id="email" type="email" label={labels.email} value={formData.email} error={errors.email} placeholder={t("form.email.placeholder")} disabled={isSubmitting} onChange={handleChange} />

          <div className="field">
            <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-1.5">{t("form.phone.lbl")}</label>
            <PhoneInput international countryCallingCodeEditable={false} defaultCountry={locale === "ar" ? "SA" : "US"} value={formData.phone} onChange={setPhone} disabled={isSubmitting} placeholder={t("form.phone.placeholder")} />
            {errors.phone && <p className="text-xs text-red-500 mt-1">{errors.phone}</p>}
          </div>
        </div>

        <div className="message-col">
          {isBusiness && (
            <div className="field">
              <label htmlFor="service" className="block text-sm font-medium text-gray-700 mb-1.5">{labels.service}</label>
              <select id="service" value={formData.service} onChange={handleChange} disabled={isSubmitting} className="contact-select">
                <option value="">{t("form.business.service.placeholder")}</option>
                {SERVICE_OPTIONS.map((option) => (
                  <option key={option} value={t(`form.business.service.options.${option}`)}>
                    {t(`form.business.service.options.${option}`)}
                  </option>
                ))}
              </select>
            </div>
          )}

          <div className="field h-full">
            <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-1.5">{labels.message}</label>
            <textarea id="message" value={formData.message} onChange={handleChange} placeholder={t("form.message.placeholder")} disabled={isSubmitting} required className={errors.message ? "border-red-400" : ""} />
            {errors.message && <p className="text-xs text-red-500 mt-1">{errors.message}</p>}
          </div>
        </div>
      </div>

      <button type="submit" disabled={isSubmitting} className={`submit-btn ${isSubmitting ? "opacity-70 cursor-not-allowed" : ""}`}>
        {isSubmitting ? t("form.submitting") : t("form.submit")}
      </button>
    </form>
  );
}
