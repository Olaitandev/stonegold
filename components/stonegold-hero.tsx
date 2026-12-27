import type { CSSProperties } from "react";
import { Hero10 } from "@/components/ui/hero-10";

// Stonegold navy and gold, scoped to this hero only
const theme = {
  "--background": "transparent", // lets the background photo show through
  "--foreground": "#F5F8FC",
  "--primary": "#F5B93F",
  "--primary-foreground": "#071A2F",
  "--muted-foreground": "#D3DEEC",
  "--accent": "#14355C",
  "--accent-foreground": "#FFFFFF",
  "--border": "#8AA0BC",
  "--input": "#8AA0BC",
  color: "#F5F8FC",
} as CSSProperties;

// Swap for your own photo, e.g. "/hero/background.jpg" in /public
const BACKGROUND =
  "https://images.unsplash.com/photo-1611404541334-45d1316002f6?auto=format&fit=crop&w=2400&q=75";

const photo = (id: string) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=900&h=1125&q=75`;

export default function StonegoldHero() {
  return (
    <div style={theme} className="relative overflow-hidden bg-black isolate">
      {/* Background photo */}
      <img
        src={BACKGROUND}
        alt=""
        fetchPriority="high"
        className="absolute inset-0 object-cover -z-20 size-full"
      />
      {/* Dark layer: change the numbers after the slash to adjust darkness */}
      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-gradient-to-b from-black/80 via-black/90 to-black/95"
      />

      <Hero10
        title="Engineering that keeps"
        titleHighlight="power and signal moving"
        description="Installation, procurement and maintenance for power utilities, telecoms operators, vehicles and homes across Nigeria."
        socialProof="Past work for TCN and Ife Iron and Steel Company"
        images={[
          photo("photo-1658330968675-94e15ed262e9"),
          photo("photo-1563068261-13ebbdf16aa3"),
          photo("photo-1635424709961-f3a150459ad4"),
        ]}
        imageAlts={[
          "Telecom tower at sunset",
          "Power cables at golden hour",
          "Two men installing solar panels on a roof",
        ]}
        animation="subtle"
        primaryCTA={{
          ctaEnabled: true,
          text: "Request a quote",
          link: "#contact",
          size: "lg",
        }}
        secondaryCTA={{
          ctaEnabled: true,
          text: "Our Services",
          link: "#services",
          size: "lg",
        }}
      />
    </div>
  );
}
