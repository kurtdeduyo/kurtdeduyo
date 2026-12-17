# Move the portfolio to Framer

In Figma Make, open **Files → File actions → Download code** to get the project ZIP. If **Files** is hidden, use **Add tab → Files**. The ZIP contains the React/TypeScript source and the original images and videos in `public/assets/`.

## Open the standalone HTML file

After unzipping, open `portfolio.html` in a browser. The file embeds the site’s styles, scripts, images, and videos; it doesn’t need a server. It’s still an interactive website, not an editable Framer document. To regenerate it after editing the source, run `pnpm install` and `pnpm export:html` in the project directory.

## Move the layout

1. Open the published portfolio in Chrome and use Framer’s [HTML to Framer extension](https://www.framer.com/html-to-framer/) to copy sections individually. Start with Landing (`#home`) and Contact (`#contact`) if you want to test the keyboards first.
2. Rebuild the page links in Framer. The current site has the home page and an Other Works page (`/projects`) with Graphic Design, Illustration, and Branding sections.
3. Upload the original images and videos to Framer, reconnect links and assets, and check the desktop and mobile layouts. Keep the original app available for comparison.

## Bring over the interactions

The ZIP is the source for a Vite app, not a Framer project. HTML to Framer copies the rendered layout; it doesn’t copy the running React code. Port the keyboard and typing behavior to separate Framer Code Components instead of pasting the entire app into Framer.

| What to move | Where to find it |
| --- | --- |
| Landing keyboard, Shift, and section navigation | `src/App.tsx` |
| Contact keyboard, screen typing, and contact links | `src/ContactDevice.tsx` |
| Shared pointer tilt, press spring, and key sounds | `src/keyboardMotion.ts`, `src/keySound.ts` |
| Layout, keyboard styling, and CSS animations | `src/index.css` |
| Featured project layout and title typing | `src/ProjectSection.tsx` |
| Other Works layout, project copy, credits, and media references | `src/ProjectCollectionPage.tsx`, `src/projectCollections.ts` |

For each Code Component, bring over only the CSS it uses, replace Vite asset paths with hosted asset URLs, and use Framer page links rather than copying the React Router setup. The landing keyboard’s handoff to the floating navigation is tied to the original page layout; port it after the Framer sections are in place.

If you need all the interactions unchanged and don’t need them editable in Framer, keep the Vite site hosted and link to it from Framer.
