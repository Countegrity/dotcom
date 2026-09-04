import lume from "lume/mod.ts";
import inline from "lume/plugins/inline.ts";

const site = lume(
  {
    src: "src",
    location: new URL("https://countegrity.com"),
    server: {
      port: 3000,
    },
  },
  {
    // Configure the default markdown plugin (markdown-it).
    markdown: {
      options: {
        html: true,
        linkify: true,
        typographer: false,
      },
    },
  },
);

// Plain modern CSS, copied as-is (no build step).
site.add("css");

// Favicons and logos live in src/ and are referenced from the templates.
// JS modules (src/js/discord-demo.js) are copied as-is, no bundling; the
// demo fetches the mark SVG at runtime so the file stays lintable.
site.copy([".svg", ".png", ".js"]);

// Publish the CNAME so GitHub Pages serves the custom domain from the artifact.
site.copy("CNAME");

// Inline the community logo SVGs into the HTML so their currentColor fill
// inherits the theme text color. When loaded via <img>, an SVG is an isolated
// document and currentColor resolves to black instead.
site.use(inline());

// Group docs pages by their "section" field for the sidebar nav.
site.helper(
  "groupDocs",
  (pages) => {
    const groups: Array<{ section: string; pages: typeof pages }> = [];
    for (const page of pages) {
      const section = page.section || "General";
      let group = groups.find((item) => item.section === section);
      if (!group) {
        group = { section, pages: [] };
        groups.push(group);
      }
      group.pages.push(page);
    }
    return groups;
  },
  { type: "helper", async: false },
);

// If the site is ever previewed from <org>.github.io/<repo>/ instead of the
// custom domain, enable the base_path plugin and set the base:
//   import basePath from "lume/plugins/base_path.ts";
//   site.use(basePath());
//   site.data("base", "/dotcom");

export default site;