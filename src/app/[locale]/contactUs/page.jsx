import UpperForm from "@/components/contact/UpperForm";
import Form from "@/components/contact/Form";
import UnderForm from "@/components/contact/UnderForm";
import Section from "@/components/shared/Section";

export default async function ContactUsPage({ searchParams }) {
  const params = await searchParams;
  const formVariant = params?.type === "business" ? "business" : "default";

  return (
    <Section innerClassName="contact">
      <UpperForm />
      <Form variant={formVariant} />
      <UnderForm />
    </Section>
  );
}
