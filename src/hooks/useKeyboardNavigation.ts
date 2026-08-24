import { useEffect } from 'react';

/**
 * Global Keyboard Arrow Navigation Hook
 * Enables comprehensive Arrow Key (Up, Down, Left, Right) navigation
 * across all inputs, forms, modal dialogs, buttons, and views.
 */
export function useKeyboardNavigation() {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      const isArrowKey = ['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'].includes(e.key);
      if (!isArrowKey) return;

      const active = document.activeElement as HTMLElement | null;
      if (!active) return;

      const isInput = active.tagName === 'INPUT';
      const isTextarea = active.tagName === 'TEXTAREA';
      const isSelect = active.tagName === 'SELECT';
      const isButton = active.tagName === 'BUTTON';
      const isEditable = isInput || isTextarea || isSelect || isButton;

      // Find the nearest contextual container (Modal or current View or Main container)
      const container =
        active.closest('.fixed') ||
        active.closest('[role="dialog"]') ||
        active.closest('form') ||
        active.closest('main') ||
        document.body;

      const focusableSelector =
        'input:not([type="hidden"]):not([disabled]), select:not([disabled]), textarea:not([disabled]), button:not([disabled]), [tabindex="0"]';

      const allCandidates = Array.from(
        container.querySelectorAll<HTMLElement>(focusableSelector)
      ).filter(el => {
        // Element must be visible
        return el.offsetParent !== null && !el.hasAttribute('disabled');
      });

      if (allCandidates.length === 0) return;

      const currentIndex = allCandidates.indexOf(active);

      // Check cursor conditions for text inputs
      if (isInput) {
        const inputEl = active as HTMLInputElement;
        const inputType = inputEl.type.toLowerCase();
        const isTextInput = ['text', 'email', 'password', 'search', 'tel', 'url', 'number'].includes(inputType);

        if (isTextInput && !e.altKey && !e.ctrlKey) {
          const valLength = inputEl.value?.length || 0;
          const selStart = inputEl.selectionStart ?? 0;
          const selEnd = inputEl.selectionEnd ?? 0;

          // For Left arrow in text inputs, only navigate if cursor is at the very beginning
          if (e.key === 'ArrowLeft' && (selStart > 0 || selEnd > 0)) {
            return;
          }
          // For Right arrow in text inputs, only navigate if cursor is at the very end
          if (e.key === 'ArrowRight' && (selStart < valLength || selEnd < valLength)) {
            return;
          }
        }
      }

      // Check textarea conditions
      if (isTextarea && !e.altKey && !e.ctrlKey) {
        const textareaEl = active as HTMLTextAreaElement;
        const selStart = textareaEl.selectionStart ?? 0;
        const selEnd = textareaEl.selectionEnd ?? 0;
        const valLength = textareaEl.value?.length || 0;

        if (e.key === 'ArrowUp' && selStart > 0) return;
        if (e.key === 'ArrowDown' && selEnd < valLength) return;
        if (e.key === 'ArrowLeft' && selStart > 0) return;
        if (e.key === 'ArrowRight' && selEnd < valLength) return;
      }

      // For select dropdowns: prevent default dropdown changing when navigating with arrows
      if (isSelect) {
        // Allow user to navigate away with ArrowUp / ArrowDown / Left / Right
      }

      // Spatial 2D Distance Calculation
      const currentRect = active.getBoundingClientRect();
      const currentCenterX = currentRect.left + currentRect.width / 2;
      const currentCenterY = currentRect.top + currentRect.height / 2;

      let bestTarget: HTMLElement | null = null;
      let minDistance = Infinity;

      for (const cand of allCandidates) {
        if (cand === active) continue;

        const candRect = cand.getBoundingClientRect();
        const candCenterX = candRect.left + candRect.width / 2;
        const candCenterY = candRect.top + candRect.height / 2;

        const dx = candCenterX - currentCenterX;
        const dy = candCenterY - currentCenterY;

        let isValidDirection = false;
        let distanceScore = Infinity;

        if (e.key === 'ArrowDown') {
          // Candidate must be below current element
          if (candCenterY > currentCenterY + 4) {
            isValidDirection = true;
            // Weigh vertical distance more heavily, horizontal distance as secondary
            distanceScore = Math.abs(dy) * 2 + Math.abs(dx);
          }
        } else if (e.key === 'ArrowUp') {
          // Candidate must be above current element
          if (candCenterY < currentCenterY - 4) {
            isValidDirection = true;
            distanceScore = Math.abs(dy) * 2 + Math.abs(dx);
          }
        } else if (e.key === 'ArrowRight') {
          // Candidate must be to the right of current element
          if (candCenterX > currentCenterX + 4) {
            isValidDirection = true;
            distanceScore = Math.abs(dx) * 2 + Math.abs(dy);
          }
        } else if (e.key === 'ArrowLeft') {
          // Candidate must be to the left of current element
          if (candCenterX < currentCenterX - 4) {
            isValidDirection = true;
            distanceScore = Math.abs(dx) * 2 + Math.abs(dy);
          }
        }

        if (isValidDirection && distanceScore < minDistance) {
          minDistance = distanceScore;
          bestTarget = cand;
        }
      }

      // If spatial candidate found, move focus
      if (bestTarget) {
        e.preventDefault();
        bestTarget.focus();
        if ('select' in bestTarget && typeof (bestTarget as HTMLInputElement).select === 'function') {
          (bestTarget as HTMLInputElement).select();
        }
        bestTarget.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'nearest' });
        return;
      }

      // Fallback: Sequential index navigation
      if (currentIndex !== -1) {
        let nextIndex = currentIndex;
        if (e.key === 'ArrowDown' || e.key === 'ArrowRight') {
          nextIndex = (currentIndex + 1) % allCandidates.length;
        } else if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') {
          nextIndex = (currentIndex - 1 + allCandidates.length) % allCandidates.length;
        }

        if (nextIndex !== currentIndex && allCandidates[nextIndex]) {
          e.preventDefault();
          const target = allCandidates[nextIndex];
          target.focus();
          if ('select' in target && typeof (target as HTMLInputElement).select === 'function') {
            (target as HTMLInputElement).select();
          }
          target.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'nearest' });
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown, true);
    return () => {
      window.removeEventListener('keydown', handleKeyDown, true);
    };
  }, []);
}
