"use client";

import { useCallback, useEffect } from "react";
import { reihWidget } from "reimaginehome-widget";
import { ListingDemoPage } from "@/components/ListingDemoPage";
import {
  WIDGET_DEV_API_BASE_URL,
  buildNpmWidgetConfigureOptions,
  resolveListingMedia,
  resolveMediaUrl,
  type ReihMediaItem,
} from "@/lib/widgetConfig";

export function PackageIntegration() {
  useEffect(() => {
    reihWidget.configure(buildNpmWidgetConfigureOptions());
    console.log(
      "[package] reimaginehome-widget configured (dev API:",
      WIDGET_DEV_API_BASE_URL,
      ")",
    );

    return () => {
      reihWidget.destroy();
      console.log("[package] reimaginehome-widget destroyed");
    };
  }, []);

  const openWidget = useCallback(async (media: ReihMediaItem[]) => {
    try {
      await reihWidget.open({
        media: media.map((item) => ({
          ...item,
          image_url: resolveMediaUrl(item.image_url),
        })),
      });
    } catch (error) {
      console.error("[package] Widget open failed:", error);
    }
  }, []);

  const handleOpenAll = useCallback(() => {
    console.log("[package] Open button clicked (all listing media)");
    void openWidget(resolveListingMedia());
  }, [openWidget]);

  const handleOpenSingle = useCallback(
    (media: ReihMediaItem) => {
      console.log("[package] Floating button clicked:", media.image_url);
      void openWidget([media]);
    },
    [openWidget],
  );

  return (
    <ListingDemoPage
      activeNav="package"
      title="REIH Next.js Widget — npm Package"
      integrationBadge="Integration: reimaginehome-widget npm package"
      description="Tests the ReimagineHome widget via the reimaginehome-widget npm package using reihWidget.configure() and reihWidget.open() — no CDN script tag."
      onOpenAll={handleOpenAll}
      onOpenSingle={handleOpenSingle}
    />
  );
}
