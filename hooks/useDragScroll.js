'use client';
import { useEffect } from 'react';

export default function useDragScroll(ref) {
  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    let isDragging = false; // siçan hal-hazırda basılı saxlanılırmı
    let startX = 0; // basılan anda siçanın X koordinatı
    let startScrollLeft = 0; // basılan anda sıranın scroll vəziyyəti
    let hasMoved = false; // siçan 5 pikseldən çox çəkilibmi

    const handlePointerDown = (e) => {
      if (e.pointerType !== 'mouse' || e.button !== 0) return;

      isDragging = true;
      hasMoved = false;
      startX = e.clientX;
      startScrollLeft = el.scrollLeft;
      el.classList.add('is-dragging'); 
    };

    // 2. Siçan hərəkət edəndə
    const handlePointerMove = (e) => {
      if (!isDragging) return;

      const distance = e.clientX - startX;
      if (Math.abs(distance) > 5) hasMoved = true;

      el.scrollLeft = startScrollLeft - distance;
    };

    // 3. Siçan düyməsi buraxılanda
    const handlePointerUp = () => {
      isDragging = false;
      el.classList.remove('is-dragging');
    };

    // 4. Çəkdikdən sonra brauzer "click" göndərə bilər.
    const handleClick = (e) => {
      if (hasMoved) {
        e.preventDefault();
        e.stopPropagation();
        hasMoved = false;
      }
    };


    const handleDragStart = (e) => e.preventDefault();

    el.addEventListener('pointerdown', handlePointerDown);
    el.addEventListener('click', handleClick, true);
    el.addEventListener('dragstart', handleDragStart);
    window.addEventListener('pointermove', handlePointerMove);
    window.addEventListener('pointerup', handlePointerUp);


    return () => {
      el.removeEventListener('pointerdown', handlePointerDown);
      el.removeEventListener('click', handleClick, true);
      el.removeEventListener('dragstart', handleDragStart);
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('pointerup', handlePointerUp);
    };
  }, [ref]);
}