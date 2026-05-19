import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { ProjectListingShell } from "@/components/sections/listing/listing";
import { InProgressStrip } from "@/components/sections/listing/in-progress";
import { CtaInvite } from "@/components/sections/listing/cta-invite";

export const metadata = {
  title: "Projects — Practice Architecture",
  description:
    "A working catalogue of completed and ongoing work — residential, civic, interior and landscape. Indexed by year, geography and discipline.",
};

export default function ProjectsPage() {
  return (
    <>
      <Header />
      <main>
        <ProjectListingShell />
        <InProgressStrip />
        {/* <CtaInvite /> */}
      </main>
      <Footer />
    </>
  );
}
