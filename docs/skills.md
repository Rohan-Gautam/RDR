# Frontend design, motion and loading states

Copy the section below into a future project brief or ask your coding assistant to read this file before starting UI work. The [source notes](#source-notes) preserve the five clips separately.

## Reusable skill

When building an interface, landing page or web app, start with the visitor’s goal. Identify the main action, the evidence that supports it and what needs to fit on a phone. Keep the project’s existing design rules and performance budget. Treat the resources below as options.

### 1. Choose a visual direction

- Browse [Awwwards](https://www.awwwards.com/) for art direction and transitions, [One Page Love](https://onepagelove.com/) for page structure and [Lapa](https://www.lapa.ninja/) for landing pages and calls to action.
- Use [Styles by Refero](https://styles.refero.design/) to study product DESIGN.md references. Extract typography, spacing, color roles and component states. Translate those patterns into the project’s own design tokens.
- [Manus](https://manus.im/) is an optional workspace for exploring sites, apps, slides and design concepts.
- Choose one layout idea and one interaction worth testing. Describe what each helps the visitor understand or do.

### 2. Build contrast with color

Try a cool accent on warm surfaces or a warm accent on cool surfaces. Reserve the accent for the most important action or detail. Check text and interactive states for accessible contrast independently of color temperature.

| Direction | Base | Companion | Accent |
| --- | --- | --- | --- |
| Editorial green | Bottle Green `#1F312B` | Bone `#F0F1EA` | Vermilion `#E03B24` |
| Warm earth | Sand `#DFBC9A` | Terracotta `#753E2B` | Cobalt, exact hex unspecified |
| Deep indigo | Indigo `#0E1525` | Celadon `#9BC5B0` | Gold `#E5A93C` |

For the current RDR site, retain Ink, Bone and Signal orange unless the brief changes. These palettes are for future exploration.

### 3. Match the tool to the interaction

| Need | Resource | First check |
| --- | --- | --- |
| Smooth velocity scrolling | [Lenis](https://github.com/darkroomengineering/lenis) | Keep native touch scrolling and test keyboard navigation and anchor links. |
| Sequenced text, image, UI or scroll effects | [GSAP](https://gsap.com/) | Sketch the sequence and make content readable without animation. |
| Three.js backgrounds such as clouds, birds, waves and halos | [Vanta](https://www.vantajs.com/) | Lazy-load and supply a static fallback for touch, reduced motion, low-end devices and WebGL failure. |
| Animated React and Next.js components | [React Bits](https://reactbits.dev/) | Inspect the chosen component’s dependencies, bundle cost and keyboard behavior. |
| Buttons, toggles, cards and 3D elements | [Uiverse](https://uiverse.io/) | Adapt the HTML/CSS, Tailwind, React or Figma example to the project’s tokens and states. |

Prefer native CSS for simple transitions. Animate transform and opacity, honor `prefers-reduced-motion`, and remove effects that distract from the primary action. Verify installation instructions, compatibility and license terms before using third-party work.

### 4. Design the loading state

Show a skeleton when a real wait would otherwise leave a blank area. Reserve the final layout’s space and keep the rest of the page usable. Never delay ready content to show a loader.

The Boneyard workflow shown in clip 4 uses the rendered DOM to derive placeholder geometry. Confirm the package names, CLI and registry path against the chosen version before running it.

1. Import `Skeleton` from `boneyard` and wrap the region that loads asynchronously.

```tsx
import { Skeleton } from 'boneyard'

<Skeleton loading={isLoading} name="product-list">
  <ProductList products={products} />
</Skeleton>
```

2. Render representative content and run `npx boneyard-js build` to snapshot the DOM and generate skeleton shapes.
3. Import the generated registry once at the application entry point. Regenerate it when the layout changes.
4. Test slow, empty, failed and successful responses. Mark the loading region with `aria-busy`, hide decorative placeholders from assistive technology and disable shimmer for reduced motion.

### 5. Deliver and verify

- Give concise setup steps, required dependencies and imports. Explain where the code belongs and how to test it.
- Check mobile, tablet and desktop layouts, keyboard focus, contrast and reduced motion. Compare layout stability and loading cost before and after adding effects.
- Report what was actually tested and any missing assets or unverified assumptions.

### 6. Design for qualified enquiries

- [Chernev, Böckenholt & Goodman, 2015](https://doi.org/10.1016/j.jcps.2014.08.002) found that choice overload depends on task difficulty, complexity, preferences and goals. Offer a useful default and a simple comparison when visitors cannot specify a project yet.
- [Seckler et al., 2014](https://research.google/pubs/designing-usable-web-forms-empirical-evaluation-of-web-form-improvement-guidelines/) tested improvements together and found faster completion and fewer attempts. Preserve choices, allow undecided budgets and show field-specific corrections.
- [Santana, Dallas & Morwitz, 2020](https://business.columbia.edu/faculty/research/consumer-reactions-drip-pricing) observed dissatisfaction when prices rose through later disclosures. Give a usable starter scope, visible exclusions and a comparable expanded package before asking for details.
- Treat these applications as hypotheses. Compare qualified enquiries per unique visit with the previous design over comparable traffic sources. Separate clicks, logged forms, email acceptance and actual conversations. Never send prospect details to analytics.

### 7. Website buying journey audit

Independent evidence and limits

- [Seckler et al.](https://research.google/pubs/designing-usable-web-forms-empirical-evaluation-of-web-form-improvement-guidelines/) tested a group of changes with 65 participants. Reduce required inputs and avoid repeated entry. The experiment did not measure RDR sales.
- [Drip pricing experiments](https://business.columbia.edu/faculty/research/consumer-reactions-drip-pricing) found dissatisfaction with later charges. Show exclusions beside estimates. [FTC review](https://www.ftc.gov/reports/bringing-dark-patterns-light) documents manipulative design risks. Avoid urgency tricks and hidden costs. This is not Indian legal guidance.

Agency examples, observed page content only

- [Designjoy](https://www.designjoy.co/) separates booking from pricing and presents work examples. Use a clear contact path alongside proof.
- [ManyPixels](https://www.manypixels.co/pricing) separates plan choice from a call. Compare by deliverables but avoid copying subscription terms.
- [WebFX](https://www.webfx.com/web-design/pricing/) ties scope to page count and custom quotes. Ignore promotional ROI claims.
- These are marketing pages with no verified conversion data. Remote mobile rendering was unavailable. Validate spacing and mobile usability on our own builds.

## Source notes

These transcripts and on-screen descriptions were supplied with the project. Counts, version labels, popularity estimates and licensing claims are preserved as clip text. Check current documentation before relying on them.

### 1. Websites you need as a vibe coder, Part 1

`video_1.mp4` · @KAI.CODESS · Music only

On-screen title — “Websites you need as a vibe coder — Part 1”

- **REACTBITS.DEV** — “130+ Animated React & Next.js components. Fully customisable. High quality interactions AI can't hallucinate from scratch.” Examples include Evil Eye and Infinite Menu.
- **STYLES.REFERO.DESIGN** — “2,000+ DESIGN.md files from real product websites. Instant color, typography, spacing & component rules. Paste straight into your AI.” Shows design tokens and typography for Caldera / The Internet Of Chains.
- **MANUS.IM** — “Agentic AI that builds websites, apps, slides & designs for you. Professional & design studio quality websites with zero coding experience required.” Shows Manus 1.6 Max.
- **UIVERSE.IO** — “7,000+ Community-made UI elements completely free. Copy as HTML/CSS, Tailwind, React, or Figma.” Shows buttons, toggles, cards and 3D cubes.

### 2. GitHub is your new design asset library, Ep. 2

`video_2.mp4` · @FIFBUILDS

> If you've ever seen one of these insane visual effects online, you're like, I could never build that. Yes you can, because GitHub is your new design asset library, and I promise you, it's not intimidating. Since you like this one, this is going to be my new series where I find and test all the repos I can. So, there's a classic called Lenis. It gives you that smooth velocity scroll that probably 90% of awards websites are using. You just drop it in, and it'll instantly upgrade your website. I honestly use it for every single project I do. The second one is called GSAP, and this is the animation library that pros have been using for years. You can do every scroll, text, image, UI animation you could possibly think of. Even some of these Webflow sites are using GSAP. The third one is called Vanta, and this is your fancy 3D animated backgrounds. WebGL that you can paste in in about five lines of code and you get these beautiful clouds, birds, waves for your hero sections. The last one is blowing up right now for a reason: React Bits. A huge library of copy-paste animations for React. Let me know if you want to see more or get a tutorial.

On-screen labels

- Lenis · `darkroomengineering/lenis` — “Smooth Scroll”
- GSAP · `jackdoyle/GSAP` — “Every premium plugin, free + no license”
- Vanta · `tengbao/vanta` / `vantajs.com` — “Three.js wrapped WebGL”
- React Bits · `DavidHDev/react-bits` / `reactbits.dev` — “Component Library”

### 3. Color palette combinations and contrast

`video_3.mp4` · @CHARLES.UNEMPLOYED

> All green and bone feels like a rehearsal at a little vermilion. Now it's opening night. Sand and terracotta, where's the sea? Bringing cobalt and there it is. Indigo and celadon, a broken bowl, one touch of gold. Now the cracks are the best part. Warm page cool accent, cool page warm accent. Follow for more.

The [palette table](#2-build-contrast-with-color) records the on-screen swatches in order. The closing rule was “Warm page cool accent, cool page warm accent.”

### 4. Skeleton screens and Boneyard

`video_4.mp4` · @TECHIE007.DEV

**Hindi transcript**

> तुमने वाइब कोडेड ऐप बना दी पर लोग तुम्हारी वेबसाइट पे आते ही चले जाते हैं क्योंकि तुमने स्केलेटन स्क्रीन्स नहीं बनाई। स्केलेटन स्क्रीन्स क्या होती है कि जब तुम्हारी वेबसाइट लोड हो रही है तो उस टाइम पे कुछ स्केलेटन स्क्रीन लोड होती है जिससे लोगों को लगता है कि ये डेटा आ रहा है। अब इसको करने के लिए एक बहुत ही सही रिपोजिटरी मेरे को मिली है जिसका नाम है बोनयार्ड। इसके अंदर तुम्हें कुछ नहीं करना बस इस लाइब्रेरी को इंपोर्ट करना और इसको बस अपने डोम जो तुम्हारा डेटा जहां पे उसके अराउंड इसको रैप कर देना और ये ऑटोमेटिकली स्केलेटन स्क्रीन बना देगा उसके अकॉर्डिंग जो भी होगी। रिपोजिटरी के लिंक के लिए कमेंट कर दो मैं तुम्हें भेज दूंगा नहीं तो मेरे ब्रॉडकास्ट चैनल में मिल जाएगा।

**English translation**

> You built a vibe-coded app, but people leave your website as soon as they arrive because you didn't make skeleton screens. What are skeleton screens? When your website is loading, skeleton screens load during that time so people feel that data is coming in. To do this, I found a great repository called Boneyard. Inside it, you don't have to do much—just import this library, wrap it around the DOM where your data is, and it will automatically create a skeleton screen matching whatever that is. Comment for the repository link and I'll send it to you, or you'll find it in my broadcast channel.

On-screen text — “Pixel-perfect skeleton loading screens, extracted from your real DOM. No manual measurement, no hand-tuned placeholders.”

The clip demonstrates wrapping a named region, building DOM snapshots and importing the generated registry. See [the loading workflow](#4-design-the-loading-state).

### 5. Go-to web design inspiration sites

`video_5.mp4` · @ASHISHHIKR · Music only

On-screen title — “my go to inspo sites for web design”

- Awwwards featuring VECTR
- One Page Love featuring curated one-page websites
- Lapa at `lapa.ninja` featuring landing page designs
