import { SiteShell } from "@/components/layout/site-shell";
import { ProfileLayout } from "@/components/profile/profile-layout";
import { PersonalDetailsForm } from "@/components/profile/personal-details-form";

export default function ProfileDetailsPage() {
  return (
    <SiteShell>
      <ProfileLayout active="details">
        <PersonalDetailsForm />
      </ProfileLayout>
    </SiteShell>
  );
}
