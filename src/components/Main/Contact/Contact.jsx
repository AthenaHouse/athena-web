import Info from "./Info/Info.jsx";
import Form from "./Form/Form.jsx";
import { $Contact } from "./Contact.styles.jsx";
import { $Page } from "../Page.styles.jsx";

/* eslint-disable react/jsx-pascal-case */
export default function Contact() {
  return (
    <$Page>
      <$Contact>
        <Info />
        <Form />
      </$Contact>
    </$Page>
  );
}
