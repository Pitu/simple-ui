import { useState } from "react";
import { Copy } from "lucide-react";
import { Button } from "./Button";
export function CopyLink({ href }: { href: string }) {
  const [status, setStatus] = useState("");
  async function copy() {
    try {
      await navigator.clipboard.writeText(new URL(href, document.baseURI).href);
      setStatus("Link copied.");
    } catch {
      setStatus(
        "Copy unavailable. Use the link’s context menu to copy its address.",
      );
    }
  }
  return (
    <div className="owner-copy">
      <a href={href}>{href}</a>
      <span role="status">{status}</span>
      <Button onClick={copy}>
        <Copy size={16} />
        Copy link
      </Button>
    </div>
  );
}
