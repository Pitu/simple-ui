import { createRoot } from "react-dom/client";
import { useState, useEffect } from "react";
import { ChevronDown, CircleHelp, RefreshCw } from "lucide-react";
import { Button, IconButton, Navigation, Popover } from "./components";
import "./gallery.css";
import { Demo } from "./Demo";
import { Catalog } from "./Catalog";
function Gallery() {
  const [current, set] = useState(location.hash || "#components");
  const demo = [
    "#demo",
    "#controls",
    "#records",
    "#events",
    "#overview",
  ].includes(current);
  const [revision, reset] = useState(0);
  useEffect(() => {
    const update = () => set(location.hash || "#components");
    window.addEventListener("hashchange", update);
    return () => window.removeEventListener("hashchange", update);
  }, []);
  useEffect(() => {
    document.getElementById(current.slice(1))?.scrollIntoView();
  }, [current]);
  return (
    <div className="owner-app" id={demo ? "demo" : "components"}>
      <header className="owner-header">
        <a className="brand" href="#components">
          <i />
          <span>
            Harold<span className="brand-dot">.</span>
          </span>
        </a>
        <Navigation
          current={demo ? "#demo" : "#components"}
          links={{
            "#components": "Components",
            "#demo": "Demo",
          }}
        />
        <Popover
          menu
          label="Mira Ellis account"
          trigger={
            <>
              <span>Mira Ellis</span>
              <ChevronDown size={16} />
            </>
          }
        >
          <strong>Mira Ellis</strong>
          <small>@mira</small>
          <a className="owner-link" href="#controls">
            Edit profile
          </a>
          <Button variant="text" onClick={() => reset((r) => r + 1)}>
            Reset examples
          </Button>
        </Popover>
      </header>
      <main className="owner-content">
        <div className="owner-heading">
          <h1>{demo ? "Demo" : "Components"}</h1>
          <Popover
            label="About the examples"
            trigger={<CircleHelp size={18} />}
          >
            <strong>Owner UI</strong>
            <p>
              All examples use local sample data. Reset restores the original
              values. CSV downloads contain only the filtered rows.
            </p>
          </Popover>
          <div className="owner-refresh">
            <IconButton
              label="Reset examples"
              onClick={() => reset((r) => r + 1)}
            >
              <RefreshCw size={17} />
            </IconButton>
          </div>
        </div>
        {demo ? <Demo key={revision} /> : <Catalog key={revision} />}
      </main>
    </div>
  );
}
createRoot(document.getElementById("root")!).render(<Gallery />);
