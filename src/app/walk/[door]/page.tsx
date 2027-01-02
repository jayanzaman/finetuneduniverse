import type { Metadata } from 'next';
import { notFound } from 'next/navigation';

import { WALK_DOORS, doorById } from '../../../components/hifi/walk/doors';
import { WalkApp } from '../../../components/hifi/walk/WalkApp';

export function generateStaticParams() {
  return WALK_DOORS.map((door) => ({ door: door.id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ door: string }>;
}): Promise<Metadata> {
  const { door: doorId } = await params;
  const door = doorById(doorId);
  if (!door) return {};
  return {
    title: `Door ${door.id}: ${door.title} | Finetuned Universe`,
    description: door.question,
    alternates: { canonical: `/walk/${door.id}` },
  };
}

export default async function WalkDoorPage({
  params,
}: {
  params: Promise<{ door: string }>;
}) {
  const { door: doorId } = await params;
  if (!doorById(doorId)) notFound();
  return <WalkApp doorId={doorId} />;
}
