import React from "react";
import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { BRAND } from "@/constants";
import { CareersClient } from "./CareersClient";

export const metadata: Metadata = {
  title: "Careers",
  description:
    "Explore open internships and career opportunities at Simplicion Private Limited in Hyderabad, including Video Editor Intern, Social Media Manager Intern, and Digital Marketing Intern.",
  openGraph: {
    title: `Careers | ${BRAND.name}`,
    description:
      "Join Simplicion Private Limited. Open internship positions in Video Editing, Social Media Management, and Digital Marketing in Hyderabad.",
  },
};

export default function CareersPage() {
  return (
    <div className="pt-32 pb-24 min-h-screen bg-background">
      <Container>
        <SectionHeading
          label="Careers"
          heading="Join Our Team"
          description="Help us build the next generation of engineering intelligence and shape the future of technology."
        />

        <CareersClient />
      </Container>
    </div>
  );
}
