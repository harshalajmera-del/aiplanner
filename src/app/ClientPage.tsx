'use client';

import dynamic from 'next/dynamic';

const AriaConversation = dynamic(
  () =>
    import('@/components/conversation/AriaConversation').then(
      (mod) => mod.AriaConversation
    ),
  {
    ssr: false,
    loading: () => (
      <main className="min-h-screen bg-slate-950 p-8 text-white">
        Preparing Aria…
      </main>
    ),
  }
);

export default function ClientPage() {
  return <AriaConversation />;
}
