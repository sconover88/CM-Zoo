"use client";

import React, { createContext, useContext, useState, useCallback } from "react";
import { connections } from "@/lib/data";

interface InteractionState {
  activeId: string | null;
  highlightedIds: Set<string>;
  activate: (id: string) => void;
  deactivate: () => void;
}

const InteractionContext = createContext<InteractionState>({
  activeId: null,
  highlightedIds: new Set(),
  activate: () => {},
  deactivate: () => {},
});

/**
 * Wraps the page with shared interaction state. When any item is activated
 * (hovered or focused), this context computes all related items across all
 * three layers and surfaces a `highlightedIds` set. Components that render
 * items subscribe to this context to apply highlight / dim styling.
 */
export function InteractionProvider({ children }: { children: React.ReactNode }) {
  const [activeId, setActiveId] = useState<string | null>(null);
  const [highlightedIds, setHighlightedIds] = useState<Set<string>>(new Set());

  const activate = useCallback((id: string) => {
    setActiveId(id);
    const related = new Set<string>([id]);

    for (const conn of connections) {
      if (conn.journeyNodeId === id) {
        conn.enablerItemIds.forEach((eid) => related.add(eid));
        conn.outcomeItemIds.forEach((oid) => related.add(oid));
      }
      if (conn.enablerItemIds.includes(id)) {
        related.add(conn.journeyNodeId);
        conn.outcomeItemIds.forEach((oid) => related.add(oid));
      }
      if (conn.outcomeItemIds.includes(id)) {
        related.add(conn.journeyNodeId);
        conn.enablerItemIds.forEach((eid) => related.add(eid));
      }
    }

    setHighlightedIds(related);
  }, []);

  const deactivate = useCallback(() => {
    setActiveId(null);
    setHighlightedIds(new Set());
  }, []);

  return (
    <InteractionContext.Provider value={{ activeId, highlightedIds, activate, deactivate }}>
      {children}
    </InteractionContext.Provider>
  );
}

export function useInteraction() {
  return useContext(InteractionContext);
}
