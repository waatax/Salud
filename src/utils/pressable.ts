import type React from 'react';

/**
 * pressable — make a clickable card that is not a <button> operable from the keyboard and
 * announced as a button (WCAG 2.1.1 Keyboard, 4.1.2 Name, Role, Value).
 *
 * Use it where a card holds block content or nested controls and swapping the element for
 * a <button> would change its layout: `<div {...pressable(() => open(id), isOpen)}>`.
 * Enter and Space activate it; keys pressed inside a nested control are left alone.
 */
export function pressable(onPress: (event: React.SyntheticEvent<HTMLElement>) => void, pressed?: boolean) {
  return {
    role: 'button' as const,
    tabIndex: 0,
    'aria-pressed': pressed,
    onClick: onPress as React.MouseEventHandler<HTMLElement>,
    onKeyDown: (event: React.KeyboardEvent<HTMLElement>) => {
      if (event.target !== event.currentTarget) return;
      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        onPress(event);
      }
    },
  };
}
