import { Suspense } from "react";
import { getAdminLiensSociaux, getAdminMessages } from "@/lib/queries/admin";
import { MessagesManager } from "@/components/admin/messages-manager";

async function MessagesPageContent() {
  const [messages, liens] = await Promise.all([
    getAdminMessages(),
    getAdminLiensSociaux(),
  ]);

  return (
    <div className="mx-auto max-w-5xl space-y-8">
      <div>
        <p className="mb-2 text-xs font-semibold tracking-[0.14em] text-[#B83F75] uppercase">
          Administration
        </p>
        <h1 className="font-heading text-3xl font-semibold text-foreground sm:text-4xl">
          Contacts &amp; Messages
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Gérez les messages reçus et vos liens vers les réseaux sociaux.
        </p>
      </div>

      <MessagesManager messages={messages} liens={liens} />
    </div>
  );
}

export default function AdminMessagesPage() {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-5xl space-y-6">
          <div className="h-10 w-64 animate-pulse rounded-xl bg-white" />
          <div className="h-96 animate-pulse rounded-3xl bg-white" />
        </div>
      }
    >
      <MessagesPageContent />
    </Suspense>
  );
}
