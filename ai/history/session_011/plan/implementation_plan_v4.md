# Integrate Originkit Animations

Based on the [Originkit](https://originkit.dev) library, I have selected the most professional, high-impact animations that fit a modern Hospital Management System. The goal is to make the site feel premium and dynamic without overwhelming the user or sacrificing accessibility.

## Proposed Changes

We will use `framer-motion` to build these animations natively in our Next.js App Router environment.

### 1. Scroll Text Reveal (Text Reveal Wall)
- **What it is**: Text elegantly fades and slides up word-by-word or letter-by-letter as the user scrolls.
- **Where we will apply it**: The main H1 heading ("Welcome to Adikesh Multispeciality Hospital") on the Landing Page.

### 2. Shiny Pill Button (Hover Effect)
- **What it is**: A premium, glossy button that has a soft animated gradient "shine" sweep across it when hovered.
- **Where we will apply it**: The primary "Book Appointment" buttons and key Call to Action buttons across the site.

### 3. Scroll Reveal Cards (Fade Up)
- **What it is**: Elements smoothly fade in and slide up when they enter the viewport, creating a cascading waterfall effect.
- **Where we will apply it**: The Statistics Cards, Department Cards, and Service Cards on the Landing Page.

## Implementation Steps

1. **Install Dependency**: Install `framer-motion`. (`clsx` and `tailwind-merge` are already installed).
2. **Create Animation Components**: 
   - `[NEW] Source/components/ui/ScrollReveal.tsx`
   - `[NEW] Source/components/ui/TextReveal.tsx`
   - `[NEW] Source/components/ui/ShinyButton.tsx`
3. **Apply to Landing Page**:
   - `[MODIFY] Source/app/page.tsx`: Wrap the hero text, stats card, and department cards in these new animation components.
4. **Documentation**:
   - Update `walkthrough.md` to document the successful integration of these Originkit components as requested.

> [!IMPORTANT]
> **User Review Required**
> Do these three animation choices (Text Reveal, Shiny Button, and Fade-Up Scroll) align with your vision for the project? If you prefer a different animation from the Originkit site (like "Magnetic Carousel" or "Glitch Text"), let me know! Otherwise, click **Proceed** to begin the implementation.
