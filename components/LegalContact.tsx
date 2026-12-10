import { site } from "@/lib/site";
export function LegalContact() {
  return (
    <>
      <p>For any questions about this document, please contact:</p>
      <p><strong>NEWFRAME AGENCY</strong><br />{site.address.lines.join(" ")}<br />Phone / WhatsApp: {site.phoneDisplay}<br />Email: {site.email || "[official business email to be added]"}</p>
    </>
  );
}
