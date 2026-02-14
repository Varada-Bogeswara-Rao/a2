PROJECT BRIEF — HIGH-END AI-DRIVEN AGENCY LANDING PAGE (NEXT.JS + TAILWIND + FRAMER MOTION)
You are designing and implementing a premier, high-end agency landing page.
This must rival elite industry benchmarks like DreamLaunch Studio and Kyte Agency. The product must feel:

Fast, lean, and scalable.

"Startup-first" and "Founder-led".

Highly technical and deeply user-centric, devoid of typical SaaS template vibes.

Cinematic, tactile, and motion-rich without sacrificing performance.

STRICTLY FOLLOW ALL CONSTRAINTS AND COMPONENT SPECIFICATIONS BELOW.

1. TYPOGRAPHY SYSTEM (LOCKED)
Only two fonts are allowed to create an old-world charm mixed with robust contemporary utility :

Hatton (High-contrast Serif)

Neue Montreal Mono (Fixed-width Sans-Serif)

Hatton — DISPLAY FONT
Purpose: Authority, old-world refinement, unapologetic class.
Allowed usage ONLY for:

Landing page hero headline (H1)

Primary section titles (H2)
Rules:

Line-height: 1.1

Tracking: Tight (-0.02em)

Neue Montreal Mono — TECHNICAL & UI FONT
Purpose: Developer-centric flavor, technical data, and UI elements.
Used for:

Body text and descriptive subtext

Badges (e.g., "Built for Startups", "Fast Dev") 

Buttons, labels, and navigation nodes

Numerical tracking (e.g., "01 / 03") 
Rules:

Uppercase for small labels and badges

Geometric, fixed-width presentation

2. COLOR & VISUAL CONSTRAINTS (LUXURY DARK MODE)
The default viewing state is strictly a sophisticated Dark Mode. Absolute black (#000000) is forbidden.

Color token mapping:

Surface Primary: Dark Charcoal Grey / Slate (Foundational background layer) 

Surface Secondary: Warm Taupe / Espresso Brown (Used for cards and elevated containers) 

Accent Primary: Deep Teal / Burnt Copper (Strictly for hover states and active indicators) 

Text Primary: Off-white / Soft Cream 

Atmosphere: Muted pastel blue to navy (Applied via CSS shaders for background depth) 

Global Texture Override:
You must implement a high-frequency film grain using the React Bits Texture Lab component, set to a 12-15% opacity CSS overlay across the entire <body>. This binds the components together and provides a tactile, "AI-era" aesthetic.

3. GLOBAL INTERACTION & MOTION SYSTEM
The native OS cursor must be hidden.

Cursor Physics: Implement the React Bits Splash Cursor or Ghost Cursor for a fluid dynamic trail when navigating the page.

Click Feedback: Implement the React Bits Click Spark to trigger a localized particle explosion on all primary onClick events.

4. LANDING PAGE SPECIFIC COMPONENT MAPPING
You must synthesize specific UI libraries for different sections of the landing page. Follow this architectural blueprint exactly:

4.1 HERO SECTION — Atmospheric Technical Dominance
Layout & Structure: Use Shadcn Blocks Agency Hero Section structural layout (accessible, responsive Radix UI primitives).
Background: Deploy Aceternity UI Aurora Background or Background Beams With Collision pushed behind the primary surface token, operating at a low opacity.
Headline: Reveal the H1 text using the React Bits Encrypted Text or Flip Words component, making the characters rapidly cycle through randomized ciphers before locking into the actual agency tagline.
Primary CTA Button: Do not use smooth UI for the main conversion anchor. Use Ekmas' Neobrutalism UI button component. It must have:

Deep Teal background 

3px solid white border and hard 8px offset shadow 

On click, translate 8px down/right to simulate a heavy mechanical press.

4.2 SERVICES & CAPABILITIES — Asymmetrical Information
Layout: Ditch standard grids. Implement the Aceternity UI Bento Grid.
Card Interactions: Wrap every Bento Grid cell in an Aceternity UI Glare Card or 3D Card Effect.
Behavior: As the user's cursor moves over the card, use Framer Motion physics to calculate X/Y coordinates, creating a 3D tilt while casting a simulated light sheen across the component's surface.

4.3 WORK / PORTFOLIO SHOWCASE — Non-Linear Exploration
Layout: Standard carousels are forbidden. You must implement the Skiper UI Things Drag and Scroll component.
Behavior: Render an infinite, physics-based spatial canvas where project thumbnails are scattered. Users must physically drag the canvas to explore.
Reveal Effect: When hovering over a thumbnail in the canvas, trigger the Skiper UI Image Reveal component to unmask high-res assets using custom clipping paths.

4.4 SOCIAL PROOF / TECH STACK — Pristine Vectors
Layout: Implement an Aceternity UI Logo Cloud with micro-interactions.
Assets: Query the 21st.dev Magic MCP SVGL Integration to pull in perfectly optimized, monochrome SVG vectors of the tech stack (e.g., Next.js, Radix, Tailwind). Do not use static PNGs.

4.5 NAVIGATION & FOOTER — Invisible Utility
Navbar: Use Aceternity UI Floating Navbar, appearing only upon upward scroll, keeping the initial viewport completely focused on the Hero.
Structure: Rely on Shadcn UI (Radix primitives) to guarantee keyboard navigation and WAI-ARIA accessibility for all dropdowns and mobile hamburger menus.

5. TECHNICAL DIRECTIVES (REACT SERVER COMPONENTS)
Push all Framer Motion physics, WebGL shaders (Aceternity/React Bits), and Radix state management into strict Client Components ("use client").

Keep the initial HTML document lightweight to ensure an immediate First Contentful Paint (FCP).

Resolve all CSS utility collisions by wrapping className props with the cn() helper utility (combining clsx and tailwind-merge).