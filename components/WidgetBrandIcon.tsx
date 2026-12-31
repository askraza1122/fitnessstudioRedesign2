"use client";

import { useEffect } from "react";

// MrAi widget loader has no icon option: the robot head is hardcoded in
// loader.js (bubble + chat header). The widget renders in an open shadow
// DOM, so the site swaps both images for the Fitness Studio logo here.
// The loader also replaces the header avatar with a letter after chat
// init, so a MutationObserver re-applies the logo whenever it changes.
//
// Sir, 28 December 2026: the plain white logo bubble was too easy to
// miss, so the bubble carries a brand-red (#E10600) glow with a gentle
// breathing pulse ring, making it read clearly as a chat button a
// visitor can click to ask anything about the website. The animation
// is slow and soft, and stops for reduced-motion visitors.
const LOGO = "/icon.png";

const STYLE = [
  ".bubble{width:64px;height:64px;background:#fff;border:2px solid #E10600;",
  "box-shadow:0 0 0 4px rgba(225,6,0,.14),0 0 22px 6px rgba(225,6,0,.45),0 10px 24px rgba(0,0,0,.22);",
  "filter:none;animation:fsBubbleGlow 2.6s ease-in-out infinite}",
  ".bubble::before,.bubble::after{content:'';position:absolute;inset:-2px;border-radius:9999px;",
  "border:2px solid rgba(225,6,0,.55);pointer-events:none;animation:fsBubbleRing 2.6s ease-out infinite}",
  ".bubble::after{animation-delay:1.3s}",
  ".bubble img{width:54px;height:54px}",
  ".bubble:hover{transform:scale(1.07)}",
  "@keyframes fsBubbleGlow{0%,100%{box-shadow:0 0 0 4px rgba(225,6,0,.12),0 0 16px 4px rgba(225,6,0,.38),0 10px 24px rgba(0,0,0,.22)}",
  "50%{box-shadow:0 0 0 6px rgba(225,6,0,.18),0 0 30px 10px rgba(225,6,0,.55),0 10px 24px rgba(0,0,0,.22)}}",
  "@keyframes fsBubbleRing{0%{transform:scale(1);opacity:.7}70%{opacity:0}100%{transform:scale(1.32);opacity:0}}",
  "@media (max-width:640px){.bubble{width:60px;height:60px;bottom:16px;right:20px}.bubble img{width:50px;height:50px}.panel{max-width:calc(100vw - 32px)!important;right:16px!important}}",
  "@media (prefers-reduced-motion:reduce){.bubble,.bubble::before,.bubble::after{animation:none}}",
  ".head .avatar{background:#fff;border-radius:9999px;overflow:hidden}",
  ".head .avatar img{width:34px;height:34px}",
  // Sir, 28 December 2026: widget green (#059669) replaced with brand
  // colours. Header and buttons brand red #E10600, white text, darker
  // red hover, sage #245C3D focus ring on form fields.
  ".head{background:#E10600;color:#fff}",
  ".prechat button,.foot button{background:#E10600;color:#fff}",
  ".prechat button:hover,.foot button:hover{background:#B90500}",
  ".prechat button:focus-visible,.foot button:focus-visible{outline:2px solid #245C3D;outline-offset:2px}",
  ".row.out .msg{background:#E10600;color:#fff}",
  ".prechat input:focus,.foot input:focus{border-color:#E10600;box-shadow:0 0 0 3px rgba(36,92,61,.18)}",
  ".msgs,.prechat,.brand{background:#FDF7F7}",
].join("");

export default function WidgetBrandIcon() {
  useEffect(() => {
    let observer: MutationObserver | null = null;
    let tries = 0;

    const apply = (root: ShadowRoot) => {
      if (!root.querySelector("#fs-widget-icon-style")) {
        const style = document.createElement("style");
        style.id = "fs-widget-icon-style";
        style.textContent = STYLE;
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
