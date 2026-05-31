"use client";

import { useState } from "react";
import { publishPortfolio, unpublishPortfolio } from "@/actions/portfolio";
import Button from "@/components/ui/Button";
import { toast } from "@/components/ui/Toast";
import type { PortfolioStatus } from "@prisma/client";

interface PublishButtonProps {
  status: PortfolioStatus;
}

export default function PublishButton({ status }: PublishButtonProps) {
  const [loading, setLoading] = useState(false);

  async function handlePublish() {
    setLoading(true);
    const result = await publishPortfolio();
    setLoading(false);
    if (result.success) toast("success", "Portfolio published!");
    else toast("error", result.error ?? "Failed");
  }

  async function handleUnpublish() {
    setLoading(true);
    const result = await unpublishPortfolio();
    setLoading(false);
    if (result.success) toast("success", "Portfolio unpublished");
    else toast("error", result.error ?? "Failed");
  }

  if (status === "LIVE") {
    return (
      <Button variant="secondary" onClick={handleUnpublish} loading={loading} size="sm">
        Unpublish
      </Button>
    );
  }

  return (
    <Button onClick={handlePublish} loading={loading} size="sm">
      Publish
    </Button>
  );
}
