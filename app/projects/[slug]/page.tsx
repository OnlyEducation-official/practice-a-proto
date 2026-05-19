import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { DetailMasthead } from "@/components/sections/detail/masthead";
import { DetailDatasheet } from "@/components/sections/detail/datasheet";
import { DetailNarrative } from "@/components/sections/detail/narrative";
import {
  DetailGallery,
  DetailPullQuote,
} from "@/components/sections/detail/gallery";
import { DetailDrawings } from "@/components/sections/detail/drawings";
import { DetailMaterials } from "@/components/sections/detail/materials";
import { DetailTimeline } from "@/components/sections/detail/timeline";
import { DetailCredits } from "@/components/sections/detail/credits";
import { DetailNextProject } from "@/components/sections/detail/next-project";
import { ReadingProgress } from "@/components/sections/detail/reading-progress";

export const metadata = {
  title: "Hafnarhús Pavilion — Practice Architecture",
  description:
    "A timber lantern at the harbour's edge — a single room held by twelve oak posts, the pavilion is a winter reading room for the city library of Reykjavík.",
};

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  await params;

  return (
    <>
      <ReadingProgress />
      <Header />
      <main>
        <DetailMasthead />
        <DetailDatasheet />
        <DetailNarrative />
        <DetailGallery />
        <DetailPullQuote />
        <DetailDrawings />
        <DetailMaterials />
        <DetailTimeline />
        <DetailCredits />
        <DetailNextProject />
      </main>
      <Footer />
    </>
  );
}
