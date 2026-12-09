import Script from "next/script";

const CHATBOT_LOADER_URL = process.env.NEXT_PUBLIC_CHATBOT_LOADER_URL || "";
const CHATBOT_WIDGET_ID = process.env.NEXT_PUBLIC_CHATBOT_WIDGET_ID || "";

export default function ChatbotWidget() {
  if (!CHATBOT_LOADER_URL || !CHATBOT_WIDGET_ID) {
    return null;
  }

  // The loader reads data-widget-id from document.currentScript and mounts
  // the launcher in a shadow root on <div data-teseo-widget>. Its position
  // comes from --teseo-launcher-right/bottom, set in globals.scss.
  return (
    <Script
      id="chatbot-widget-loader"
      src={CHATBOT_LOADER_URL}
      data-widget-id={CHATBOT_WIDGET_ID}
      strategy="afterInteractive"
    />
  );
}
