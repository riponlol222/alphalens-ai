import type { Metadata } from "next";
import { MILESTONES, VERIFIED_MILESTONE_COUNT } from "@/data/development";
import { PageHeader } from "@/components/PageHeader";
import { SectionBand } from "@/components/SectionBand";
import { MilestoneTracker } from "@/components/MilestoneTracker";

export const metadata: Metadata = {
  title: "Achievements & Milestones",
  description: `Verified startup milestones tracker — currently ${VERIFIED_MILESTONE_COUNT}/${MILESTONES.length} verified.`,
};

export default function AchievementsPage() {
  return (
    <>
      <PageHeader
        eyebrow="Development · Achievements"
        title="Verified startup milestones"
        lead="Every foundational, research, infrastructure, and legal checkpoint is tracked transparently. Milestones move from pending to verified only after documented evidence exists."
        status={`${VERIFIED_MILESTONE_COUNT} / ${MILESTONES.length} verified`}
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Development" }, { label: "Achievements" }]}
      />

      <SectionBand surface="paper" bordered={false}>
        <MilestoneTracker />
      </SectionBand>
    </>
  );
}
