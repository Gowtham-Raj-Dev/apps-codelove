import Breadcrumb from "@/components/Breadcrumb";
import CommunityBoard from "@/components/CommunityBoard";
import { site } from "@/data/site";

export const metadata = {
  title: "Community Messages",
  description: `Share Android app ideas, APK feedback, or bug reports with ${site.developer} for CodeLove Apps.`,
  alternates: { canonical: "/community/" },
  openGraph: {
    title: `Community Messages — ${site.name}`,
    description: `Feedback, app requests and bug reports for ${site.name}.`,
    url: `${site.url}/community/`,
  },
};

export default function CommunityPage() {
  return (
    <section className="page-hero" aria-label="Community messages">
      <div className="container">
        <Breadcrumb items={[{ label: "Home", href: "/" }, { label: "Community", href: "/community" }]} />
        <CommunityBoard
          site="apps.codelove.in"
          siteName="CodeLove Apps"
          subtitle="Request new Android apps or 3D games, report APK install or device issues, or share feedback. Replies from Gowtham appear right here."
          topics={["App Request", "Android Games", "APK Download", "Bug Report", "Tool Idea"]}
          placeholder="Which Android app or game would you like next, or how is an app working on your phone?"
          theme="dark"
          accent="#3b82f6"
          accentInk="#ffffff"
        />
      </div>
    </section>
  );
}
