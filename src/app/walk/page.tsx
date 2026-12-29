import type { Metadata } from 'next';
import { WalkApp } from '../../components/hifi/walk/WalkApp';

export const metadata: Metadata = {
  title: 'Walk the eight thresholds | Finetuned Universe',
  description:
    'A guided walk through the eight thresholds everything had to cross, one door at a time.',
  alternates: { canonical: '/walk' },
};

export default function WalkPage() {
  return <WalkApp />;
}
