"use client";

import { useCallback, useEffect } from "react";
import { ListingDemoPage } from "@/components/ListingDemoPage";
import {
  WIDGET_PUBLIC_KEY,
  WIDGET_SCRIPT_URL,
  buildWidgetConfig,
  resolveListingMedia,
  resolveMediaUrl,
  type ReihMediaItem,
} from "@/lib/widgetConfig";

const WIDGET_SCRIPT_ID = "reih-widget-script";

export function ScriptEmbedIntegration() {
  useEffect(() => {
    window.reihWidgetConfig = buildWidgetConfig();
    console.log("[script-embed] Widget config created");
  }, []);

  useEffect(() => {
    if (document.getElementById(WIDGET_SCRIPT_ID)) {
      return;
    }

    const script = document.createElement("script");
    script.id = WIDGET_SCRIPT_ID;
    script.src = `${WIDGET_SCRIPT_URL}?v=${Date.now()}`;
    script.async = true;
    script.setAttribute("data-public-key", WIDGET_PUBLIC_KEY);
    script.onload = () => {
      console.log("[script-embed] Widget script loaded");
    };
    script.onerror = () => {
      console.error("[script-embed] Widget script failed to load");
    };
    document.body.appendChild(script);
  }, []);

  const openWidget = useCallback(async (media: ReihMediaItem[]) => {
    if (!window.reihWidget || typeof window.reihWidget.open !== "function") {
      console.error("[script-embed] reihWidget is not available yet");
      return;
    }

    try {
      await window.reihWidget.open({
        media: media.map((item) => ({
          ...item,
          image_url: resolveMediaUrl(item.image_url),
        })),
      });
    } catch (error) {
      console.error("[script-embed] Widget open failed:", error);
    }
  }, []);

  const handleOpenAll = useCallback(() => {
    console.log("[script-embed] Open button clicked (all listing media)");
    void openWidget(resolveListingMedia());
  }, [openWidget]);

  const handleOpenSingle = useCallback(
    (media: ReihMediaItem) => {
      console.log("[script-embed] Floating button clicked:", media.image_url);
      void openWidget([media]);
    },
    [openWidget],
  );

  return (
    <ListingDemoPage
      activeNav="script-embed"
      title="REIH Next.js Widget — CDN Script Embed"
      integrationBadge="Integration: CDN widget.js + window.reihWidgetConfig"
      description="Tests the ReimagineHome hybrid iframe widget via a dynamically loaded script tag and data-public-key attribute — the original embed approach."
      onOpenAll={handleOpenAll}
      onOpenSingle={handleOpenSingle}
    />
  );
}
