import { redirect } from "next/navigation";

export default async function ProjectsRedirectPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  redirect(`/${locale}/our-work`);
}
