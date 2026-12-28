'use client';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(useGSAP, ScrollTrigger);
export const CON_MOVIMIENTO = '(prefers-reduced-motion: no-preference)';
export { gsap, ScrollTrigger, useGSAP };
