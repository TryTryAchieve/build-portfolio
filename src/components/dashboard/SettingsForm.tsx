"use client";

import { useState } from "react";
import { updateSlug, publishPortfolio, unpublishPortfolio } from "@/actions/portfolio";
import Input from "@/components/ui/Input";
import Button from "@/components/ui/Button";
import Card from "@/components/ui/Card";
import StatusBadge from "@/components/ui/StatusBadge";
import { toast } from "@/components/ui/Toast";
import type { PortfolioStatus } from "@prisma/client";

interface SettingsFormProps {
  slug: string;
  status: PortfolioStatus;
}

export default function SettingsForm({ slug, status }: SettingsFormProps) {
  const [currentSlug, setCurrentSlug] = useState(slug);
  const [loading, setLoading] = useState(false);

  const rootDomain = process.env.NEXT_PUBLIC_ROOT_DOMAIN ?? "localhost:3000";
  const supportsSubdomains = !rootDomain.includes(".vercel.app") && rootDomain !== "localhost:3000";
  const protocol = rootDomain.includes("localhost") ? "http" : "https";

  function getPortfolioUrl(slugValue: string) {
    if (supportsSubdomains) {
      return `${protocol}://${slugValue}.${rootDomain}`;
    }
    return `${protocol}://${rootDomain}/portfolio/${slugValue}`;
  }

  function getPortfolioDisplay(slugValue: string) {
    if (supportsSubdomains) {
      return `${slugValue}.${rootDomain}`;
    }
    return `${rootDomain}/portfolio/${slugValue}`;
  }

  async function handleSlugSave() {
    setLoading(true);
    const result = await updateSlug(currentSlug);
    setLoading(false);
    if (result.success) toast("success", "URL updated");
    else toast("error", result.error ?? "Failed to update");
  }

  async function handlePublish() {
    setLoading(true);
    const result = await publishPortfolio();
    setLoading(false);
    if (result.success) toast("success", "Portfolio is now live!");
    else toast("error", result.error ?? "Failed to publish");
  }

  async function handleUnpublish() {
    setLoading(true);
    const result = await unpublishPortfolio();
    setLoading(false);
    if (result.success) toast("success", "Portfolio unpublished");
    else toast("error", result.error ?? "Failed to unpublish");
  }

  return (
    <div className="space-y-8">
      <Card>
        <h2 className="font-display text-lg text-primary font-semibold mb-4">
          Portfolio URL
        </h2>
        <div className="flex flex-col md:flex-row gap-4 items-end">
          <div className="flex-1">
            <Input
              label="Subdomain Slug"
              value={currentSlug}
              onChange={(e) => setCurrentSlug(e.target.value)}
              placeholder="sushant-bharti"
            />
            <p className="text-xs text-outline font-mono mt-2">
              Your portfolio will be at:{" "}
              <span className="text-primary">
                {getPortfolioDisplay(currentSlug || "your-slug")}
              </span>
            </p>
          </div>
          <Button onClick={handleSlugSave} loading={loading} size="md">
            Save URL
          </Button>
        </div>
      </Card>

      <Card>
        <h2 className="font-display text-lg text-primary font-semibold mb-4">
          Publishing
        </h2>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <p className="text-sm text-on-surface-variant">Status:</p>
            <StatusBadge status={status} />
          </div>
          <div>
            {status === "LIVE" ? (
              <Button variant="secondary" onClick={handleUnpublish} loading={loading}>
                Unpublish
              </Button>
            ) : (
              <Button onClick={handlePublish} loading={loading}>
                Publish Portfolio
              </Button>
            )}
          </div>
        </div>
        {status === "LIVE" && currentSlug && (
          <div className="mt-4 p-3 bg-success/5 border border-success/20">
            <p className="text-sm text-success font-mono">
              Live at:{" "}
              <a
                href={getPortfolioUrl(currentSlug)}
                target="_blank"
                rel="noopener noreferrer"
                className="underline"
              >
                {getPortfolioDisplay(currentSlug)}
              </a>
            </p>
          </div>
        )}
      </Card>
    </div>
  );
}
