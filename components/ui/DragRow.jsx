'use client';
import { useRef } from 'react';
import useDragScroll from '../../hooks/useDragScroll';

export default function DragRow({ children, className = '' }) {
  const rowRef = useRef(null);
  useDragScroll(rowRef);

  return (
    <div ref={rowRef} className={`row ${className}`}>
      {children}
    </div>
  );
}