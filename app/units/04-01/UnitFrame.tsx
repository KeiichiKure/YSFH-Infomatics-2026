'use client';

import { useId, useRef, useState, type ReactNode } from 'react';

export function UnitFrame({ header, navigation, children }: {
  header: ReactNode; navigation: ReactNode; children: ReactNode;
}) {
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);
  const menuId = useId();
  return <main className="programming-unit" onKeyDown={event => {
    if (event.key === 'Escape' && open) {
      setOpen(false);
      toggle.current?.focus();
    }
  }}>
    {header}
    <div className="py-toolbar"><div className="py-toolbar-inner">
      <button ref={toggle} type="button" aria-expanded={open} aria-controls={menuId} onClick={() => setOpen(current => !current)}>
        <span aria-hidden="true">{open ? '〈' : '☰'}</span>{open ? '項目一覧を隠す' : '項目一覧を表示'}
      </button>
      <div className="py-menu" id={menuId} hidden={!open} onClick={event => {
        if (event.target instanceof Element && event.target.closest('a[href^="#"]')) {
          setOpen(false);
          toggle.current?.focus({ preventScroll: true });
        }
      }}>{navigation}</div>
    </div></div>
    <article className="py-content" id="learning-content">{children}</article>
  </main>;
}
