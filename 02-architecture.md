# Rohit Rai Portfolio — Technical Architecture

## 1. Stack

Use:

- React
- TypeScript
- Vite
- GSAP
- GSAP ScrollTrigger where useful

Use CSS/Tailwind according to the existing project setup. Do not introduce unnecessary dependencies.

## 2. Component Architecture

Use reusable components such as:

- Navbar
- Hero
- SectionHeading
- CTAButton
- CreatorCarousel
- CreatorCard
- Stats
- StatCard
- BestWorkCarousel
- VideoCard
- ProjectsGrid
- ProjectCard
- ToolCarousel
- ToolCard
- Contact
- Footer

Avoid creating dozens of tiny components with no meaningful reuse.

## 3. Shared Carousel Architecture

Creator Carousel, Best Work Carousel, and Tools Carousel must share the same conceptual animation system.

The carousel should support:

- previous
- next
- center active item
- left/right side items
- keyboard navigation
- pointer/touch interaction where appropriate
- responsive behavior

Desktop visual model:

[ LEFT ] [ ACTIVE CENTER ] [ RIGHT ]

The center item is:
- larger
- brighter
- visually dominant

Side items:
- smaller
- darker
- partially visible

Use GSAP for transitions.

Do not build three unrelated carousel systems.

## 4. Data-Driven Content

Creators, projects, videos, and tools should be represented as data arrays/objects.

This allows content to be replaced without rewriting components.

Example conceptual data:

creator:
- name
- category
- image
- projectCount
- video
- description

project:
- title
- category
- thumbnail
- video
- duration
- creator/client
- tools

tool:
- name
- logo
- category

Use placeholders until Rohit's real content is supplied.

## 5. Animation Architecture

Use GSAP for meaningful motion.

Prefer:
- transforms
- opacity
- clip-path
- scale
- position
- timeline sequencing

Avoid animating layout-heavy properties unnecessarily.

Use ScrollTrigger only where scroll-driven motion improves the experience.

Respect prefers-reduced-motion.

## 6. Hero Architecture

The hero must reserve a visual animation area.

Do NOT put:
- computer/workstation illustration
- editor sitting at a desk
- random futuristic character

in the final hero.

The visual area is reserved for a custom abstract/cinematic animation that can later use:
- moving frames
- video fragments
- light trails
- particles
- timeline-inspired motion
- layered imagery

The hero should remain lightweight and responsive.

## 7. Responsive Architecture

Breakpoints should support at least:

- 1440px+
- 1024px
- 768px
- 480px
- 375px
- 320px

No horizontal page overflow.

Carousels must remain usable with touch.

Navigation becomes a mobile menu.

## 8. Performance

Prioritize:
- lazy-loaded images
- lazy-loaded videos
- poster images
- optimized media
- limited simultaneous animation
- cleanup of GSAP timelines/listeners
- reduced-motion support

Do not introduce heavy WebGL unless there is a clear benefit.

## 9. Maintainability

Keep:
- content separate from presentation
- animation logic reusable
- components understandable
- naming consistent
- no unnecessary abstraction
