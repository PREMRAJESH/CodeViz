import { notFound } from "next/navigation";
import LessonWorkspace from "@/components/workspace/LessonWorkspace";
import { LESSONS } from "@/engine/lessons";
import { resolveLessonById } from "@/engine/lessonResolver";

export function generateStaticParams() {
  return LESSONS.map((lesson) => ({ id: lesson.id }));
}

export default async function LessonPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const resolved = resolveLessonById(id);
  if (!resolved) {
    notFound();
  }
  return <LessonWorkspace key={resolved.lesson.id} lessonId={resolved.lesson.id} />;
}
