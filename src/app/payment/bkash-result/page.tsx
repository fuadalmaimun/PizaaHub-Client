import Link from "next/link";
import { CheckCircleIcon, XCircleIcon } from "lucide-react";

import { Button } from "@/components/ui/button";

// Landing page after bKash sends the customer back.
// The server already verified the payment before redirecting here.
export default async function BkashResultPage({
  searchParams,
}: {
  searchParams: Promise<{ status?: string }>;
}) {
  const { status } = await searchParams;
  const isSuccess = status === "success";
  const isCancelled = status === "cancelled";

  return (
    <main className="flex min-h-[calc(100vh-4rem)] flex-1 items-center justify-center bg-gradient-to-br from-orange-50 via-rose-50 to-amber-50 px-4 py-16 dark:from-stone-950 dark:via-stone-900 dark:to-stone-950">
      <div className="w-full max-w-xl rounded-2xl border border-orange-100 bg-white p-8 text-center shadow-xl shadow-orange-100/50 sm:p-10 dark:border-stone-800 dark:bg-stone-900 dark:shadow-none">
        <span
          className={`mx-auto flex size-16 items-center justify-center rounded-full ${
            isSuccess
              ? "bg-emerald-100 text-emerald-600 dark:bg-emerald-500/10"
              : "bg-rose-100 text-rose-600 dark:bg-rose-500/10"
          }`}
        >
          {isSuccess ? (
            <CheckCircleIcon className="size-8" />
          ) : (
            <XCircleIcon className="size-8" />
          )}
        </span>
        <h1 className="mt-6 text-2xl font-bold tracking-tight">
          {isSuccess
            ? "bKash payment successful"
            : isCancelled
              ? "bKash payment cancelled"
              : "bKash payment failed"}
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">
          {isSuccess
            ? "Your order is paid. The vendor will start preparing your pizza."
            : "No money was taken and your order is still unpaid. You can pay again from My Orders, or pay cash on delivery."}
        </p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-center">
          <Button asChild className="bg-primary text-primary-foreground">
            <Link href="/dashboard/customer/orders">Go to My Orders</Link>
          </Button>
          <Button asChild variant="outline">
            <Link href="/menu">Back to Menu</Link>
          </Button>
        </div>
      </div>
    </main>
  );
}
