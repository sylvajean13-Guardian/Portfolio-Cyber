import MiniTombolaPage from "@/components/MiniTombolaPage";

export const metadata = {
  title: "Mini Tombola — Application Full Stack",
  description:
    "Application web Full Stack de campagne promotionnelle et de tirage au sort : API REST Node.js/Express, SQLite avec transactions, validation Zod, interface React et tests automatisés.",
};

export default function Page() {
  return <MiniTombolaPage />;
}