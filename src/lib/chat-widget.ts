// The LeadConnector chat widget opens with a greeting bubble that sits on top
// of the sticky "Get My Free Solar Quote" bar. Below the bar's `lg` breakpoint,
// hide that greeting and lift the chat button above the bar. Tapping the button
// still opens the chat. The widget lives in an open shadow root, so page CSS
// cannot reach it.
const CSS = `@media (max-width: 1023px) {
  .lc_text-widget--prompt { display: none !important; }
  .lc_text-widget:not(.lc_text-widget--active) .lc_text-widget--bubble { bottom: 104px !important; }
}`;

export const quietChatWidgetOnPhones = () => {
  let tries = 0;
  const apply = () => {
    const root = document.querySelector('chat-widget')?.shadowRoot;
    if (!root) {
      // The widget script loads late; stop looking after a minute.
      if (tries++ < 600) setTimeout(apply, 100);
      return;
    }
    const style = document.createElement('style');
    style.textContent = CSS;
    root.appendChild(style);
  };
  apply();
};
