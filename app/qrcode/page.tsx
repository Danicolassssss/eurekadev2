import type { Metadata } from "next";
import QrExperience from "./QrExperience";

export const metadata: Metadata = {
  title: "Vous avez scanné le QR Code — Eurekadev",
  description:
    "Bravo, vous avez scanné le QR Code. Maintenant qu'on est là, parlons de votre futur site.",
};

export default function QrCode() {
  return (
    <main>
      <QrExperience />
    </main>
  );
}
