import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);
// Finish animations on time even when frames are slow, so content never lingers half-visible.
gsap.ticker.lagSmoothing(0);

export { gsap, ScrollTrigger };
