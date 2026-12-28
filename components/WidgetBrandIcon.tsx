"use client";

import { useEffect } from "react";

// MrAi widget loader has no icon option: the robot head is hardcoded in
// loader.js (bubble + chat header). The widget renders in an open shadow
// DOM, so the site swaps both images for the Fitness Studio logo here.
// The loader also replaces the header avatar with a letter after chat
// init, so a MutationObserver re-applies the logo whenever it changes.
const LOGO = "/icon.png";

export default function WidgetBrandIcon() {
  useEffect(() => {
    let observer: MutationObserver | null = null;
    let tries = 0;

    const apply = (root: ShadowRoot) => {
      if (!root.querySelector("#fs-widget-icon-style")) {
        const style = document.createElement("style");
        style.id = "fs-widget-icon-style";
        style.textContent =
          ".bubble{background:#fff;border:1px solid #e5e7eb;filter:drop-shadow(0 6px 14px rgba(0,0,0,.18))}" +
          ".bubble img{width:46px;height:46px}" +
          ".head .avatar{background:#fff;border-radius:9999px;overflow:hidden}" +
          ".head .avatar img{width:34px;height:34px}";
        root.appendChild(style);
      }
      root.querySelectorAll("img").forEach((img) => {
        if (!img.src.endsWith(LOGO)) {
          img.src = LOGO;
          img.alt = "Fitness Studio";
        }
      });
      const avatar = root.querySelector("#mgAvatar");
      if (avatar && !avatar.querySelector("img")) {
        avatar.textContent = "";
        const img = document.createElement("img");
        img.src = LOGO;
        img.alt = "Fitness Studio";
        avatar.appendChild(img);
      }
    };

    const timer = window.setInterval(() => {
      tries += 1;
      const host = document.querySelector("[data-mg-widget]") as HTMLElement | null;
      if (host && host.shadowRoot) {
        window.clearInterval(timer);
        const root = host.shadowRoot;
        apply(root);
        observer = new MutationObserver(() => apply(root));
        observer.observe(root, { childList: true, subtree: true, attributes: true, attributeFilter: ["src"] });
      } else if (tries > 60) {
        window.clearInterval(timer);
      }
    }, 250);

    return () => {
      window.clearInterval(timer);
      if (observer) observer.disconnect();
    };
  }, []);

  return null;
}
