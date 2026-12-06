import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import type { Dictionary } from "@/i18n/dictionaries/en";
import { GroupsExplorer } from "./groups-explorer";

// Server component shell; only GroupsExplorer ships JavaScript.
export function GroupsSection({ t }: { t: Dictionary["groups"] }) {
  return (
    <section id="groups" aria-labelledby="groups-title" className="py-12 md:py-16">
      <Container>
        <SectionHeading id="groups-title" title={t.title} body={t.body} />
        <GroupsExplorer t={t} />
      </Container>
    </section>
  );
}
