import GreenLink from "@/components/GreenLink";
import type { Post } from ".";

export default {
  slug: "garments-digital",
  title: "Garments Digital",
  date: "2023-10-25",
  preview: "Turning prints into animated 3D T-shirt mockups, right in the browser.",
  body: (
    <>
      <p>
        Felix Willen and I came up with <GreenLink href="https://garments.digital/">Garments.Digital</GreenLink> during a
        practice module in Code &amp; Context. Later Victor Jan Carlier joined to run admin and project management.
      </p>
      <p>
        Designing clothes digitally usually means heavy, expensive and complicated software. We built the opposite: a{" "}
        <strong>web app that runs on any device</strong>. Upload a print, pick a colour, add text or graphics, and get an{" "}
        <em>animated 3D T-shirt mockup</em> ready for Instagram, your website or a Shopify store.
      </p>
      <p>
        Halfway through we threw away our first stack. It was easy to start with, but we kept rebuilding the basics.
        The harder tool paid off fast.
      </p>
      <p>
        The project received the{" "}
        <GreenLink href="https://kisd.de/news/garments-digital-erhaelt-gruenderstipendium-nrw/">
          Gründerstipendium NRW
        </GreenLink>{" "}
        and{" "}
        <GreenLink href="https://www.th-koeln.de/hochschule/studierende-der-th-koeln-entwickeln-software-fuer-designerinnen_108858.php">
          TH Köln wrote about it
        </GreenLink>
        . Next up: more garments like hoodies and trousers, and a Discord community for designers.
      </p>
      <img src="/posts/garments-digital/logo-animated.gif" alt="Animated Garments.Digital logo" />
      <img src="/posts/garments-digital/press-01.png" alt="Pink 3D T-shirt mockup with a Garments Digital print" />
      <img src="/posts/garments-digital/press-02.png" alt="3D garments scattered around the Garments Digital logo" />
    </>
  ),
} satisfies Post;
