"use client";

import Link from "next/link";
import { useState } from "react";
import { Button, ButtonLink } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { MonoLabel } from "@/components/ui/mono-label";
import { atlasThemes, useDemo, type AtlasTheme } from "@/lib/demo/store";
import { NodeMap } from "./node-map";

export function AtlasView() {
  const { state } = useDemo();
  const themes = atlasThemes(state);
  const waiting = state.reflection.decision === null && state.reflection.explanation !== null;

  return (
    <div className="space-y-8">
      <section aria-labelledby="map-title" className="space-y-4">
        <h2 id="map-title" className="sr-only">
          Map of themes
        </h2>
        <NodeMap themes={themes} />
        <p className="text-center text-sm text-ink-soft">
          The map shows the same {themes.length} sample {themes.length === 1 ? "theme" : "themes"} as the list
          below.
        </p>
      </section>

      {waiting && (
        <p className="rounded-md border border-line px-4 py-3 text-sm text-ink-soft">
          A sample theme is waiting for your choice in{" "}
          <Link href="/explore/reflection" className="font-medium text-primary underline-offset-4 hover:underline">
            guided reflection
          </Link>
          .
        </p>
      )}

      <section aria-labelledby="list-title" className="space-y-3">
        <h2 id="list-title" className="font-display text-xl font-medium">
          Themes
        </h2>
        {themes.length === 0 ? (
          <Card>
            <p className="text-sm text-ink-soft">No themes right now. Explore again, or reset the demo.</p>
            <div className="mt-4">
              <ButtonLink href="/explore" variant="secondary">
                Go to Explore
              </ButtonLink>
            </div>
          </Card>
        ) : (
          <ol className="space-y-3">
            {themes.map((theme, i) => (
              <li key={theme.id}>
                <ThemeRow theme={theme} index={i + 1} />
              </li>
            ))}
          </ol>
        )}
        <p className="text-xs leading-relaxed text-ink-soft">
          Sample themes are fictional. They are not findings about you. You can rename or remove any of
          them.
        </p>
      </section>

      <div className="flex flex-wrap gap-3 pt-2">
        <ButtonLink href="/close" variant="secondary">
          Finish this visit
        </ButtonLink>
      </div>
    </div>
  );
}

function ThemeRow({ theme, index }: { theme: AtlasTheme; index: number }) {
  const { dispatch } = useDemo();
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState(theme.label);

  return (
    <Card className="p-4 sm:p-5">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <MonoLabel>
            {index} / Sample
          </MonoLabel>
          <p className="mt-1 font-display text-lg font-medium">{theme.label}</p>
          <p className="mt-1 text-sm text-ink-soft">
            Source:{" "}
            <Link href={`/archive#${theme.source}`} className="font-medium text-primary underline-offset-4 hover:underline">
              see the sample entry
            </Link>
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <Button variant="secondary" className="h-9 px-3 text-sm" onClick={() => setEditing((v) => !v)} aria-expanded={editing}>
            {editing ? "Close" : "Rename"}
          </Button>
          <Button variant="ghost" className="h-9 px-3 text-sm" onClick={() => dispatch({ type: "removeTheme", theme: theme.id })}>
            Remove
          </Button>
        </div>
      </div>
      {editing && (
        <form
          className="mt-4 flex flex-wrap gap-2"
          onSubmit={(event) => {
            event.preventDefault();
            dispatch({ type: "renameTheme", theme: theme.id, label: draft });
            setEditing(false);
          }}
        >
          <label htmlFor={`rename-${theme.id}`} className="sr-only">
            New name for {theme.label}
          </label>
          <input
            id={`rename-${theme.id}`}
            value={draft}
            maxLength={60}
            onChange={(event) => setDraft(event.target.value)}
            className="h-11 min-w-0 flex-1 rounded-md border border-muted bg-canvas px-3 text-base text-ink"
          />
          <Button type="submit">Save name</Button>
        </form>
      )}
    </Card>
  );
}
