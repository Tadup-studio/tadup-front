"use client";

import { useRef } from "react";

export function ServiceIndex({ links, label }: { links: readonly { id: string; title: string }[]; label: string }) {
  const menu = useRef<HTMLDetailsElement>(null);

  return (
    <details className="service-index" ref={menu}>
      <summary>{label}</summary>
      <ul>
        {links.map(({ id, title }) => (
          <li key={id}><a href={`#service-${id}`} onClick={() => { if (menu.current) menu.current.open = false; }}>{title}</a></li>
        ))}
      </ul>
    </details>
  );
}
