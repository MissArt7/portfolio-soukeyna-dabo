import { Suspense } from "react";
import { Header } from "@/components/public/header";
import { Footer } from "@/components/public/footer";
import { getPublicPortfolioData } from "@/lib/queries/public";

async function DynamicFooter() {
  const data = await getPublicPortfolioData();
  return (
    <Footer
      nom={data.profil.nom}
      titre={data.profil.titre_professionnel}
      email={data.profil.email_contact}
      whatsapp={data.profil.whatsapp}
      liensSociaux={data.liens_sociaux}
    />
  );
}

export default function PublicLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <Header />
      <main className="flex-1">{children}</main>
      <Suspense fallback={<Footer />}>
        <DynamicFooter />
      </Suspense>
    </>
  );
}
