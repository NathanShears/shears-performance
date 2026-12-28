'use client';

import { useEffect } from 'react';

/** Points each button's hover fill at where the pointer arrived. */
export function ButtonFill() {
  useEffect(() => {
    const aim = (event: PointerEvent) => {
      const target = event.target as Element | null;
      const button = target?.closest<HTMLElement>('.btn, .header__cta');
      // Moving between a button's own children is not a new arrival.
      if (!button || button.contains(event.relatedTarget as Node | null)) return;

      const box = button.getBoundingClientRect();
      const x = event.clientX - box.left;
      const y = event.clientY - box.top;
      const cover =
        2 * Math.hypot(Math.max(x, box.width - x), Math.max(y, box.height - y));

      button.style.setProperty('--fx', `${x}px`);
      button.style.setProperty('--fy', `${y}px`);
      button.style.setProperty('--fd', `${Math.ceil(cover)}px`);
    };

    document.addEventListener('pointerover', aim);
    return () => document.removeEventListener('pointerover', aim);
  }, []);

  return null;
}
