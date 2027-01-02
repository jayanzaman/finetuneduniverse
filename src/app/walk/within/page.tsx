import type { Metadata } from 'next';
import { WalkApp } from '../../../components/hifi/walk/WalkApp';

export const metadata: Metadata = {
  title: 'Inside a cell | Finetuned Universe',
  description: 'The walk ends inside a cell, with the open questions still open.',
  alternates: { canonical: '/walk/within' },
};

export default function WalkWithinPage() {
  return <WalkApp ending />;
}
