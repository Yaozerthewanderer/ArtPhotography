import ContactForm from "../_components/ContactForm";

export const metadata = {
  title: "Contact",
};

//Refresh everyday

export default async function Page() {
  return <ContactForm />;
}
