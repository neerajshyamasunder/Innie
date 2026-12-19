"use client";

import Link from "next/link";
import { useState } from "react";
import { HintCard } from "@/components/hints/hint-card";
import { Button, ButtonLink } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { MonoLabel } from "@/components/ui/mono-label";
import { observationsFor } from "@/lib/demo/observations";
import { atlasThemes, useDemo, type AtlasTheme } from "@/lib/demo/store";
import { NodeMap } from "./node-map";
import { NetworkEmpty } from "@/components/illustrations";
import { ObservationCard } from "./observation-card";

export function AtlasView() {
  const { state } = useDemo();
  const themes = atlasThemes(state);
  const possible = observationsFor(state).filter((o) => o.status === "open" || o.status === "later");
  const acceptedCount = state.atlas.accepted.length;

  return (
    <div className="space-y-10">
      {possible.length > 0 && <HintCard id="observation" />}

      <section aria-labelledby="possible-title" className="space-y-4">
        <h2 id="possible-title" className="font-display text-xl font-medium">
          Possible connections
        </h2>
        {possible.length === 0 ? (
          <div className="flex flex-col items-center gap-4 rounded-lg border border-dashed border-line px-5 py-8 text-center sm:flex-row sm:text-left">
            <NetworkEmpty className="size-32 shrink-0" />
            <p className="text-sm leading-relaxed text-ink-soft">
              Possible connections appear here after a guided reflection. Nothing is suggested until you finish one, and
              nothing is added unless you accept it.
            </p>
          </div>
        ) : (
          <div className="space-y-3">
            {possible.map((obs) => (
              <ObservationCard key={obs.id} obs={obs} />
            ))}
          </div>
        )}
      </section>

      <section aria-labelledby="map-title" className="space-y-4">
        <h2 id="map-title" className="sr-only">
          Map of themes
        </h2>
        <NodeMap themes={themes} />
        <p className="text-center text-sm text-ink-soft">The map shows the same {themes.length} themes as the list below.</p>
      </section>

      {acceptedCount > 0 && <HintCard id="accepted" />}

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
          Themes are fictional or chosen by you. They are not findings about you. You can rename or remove any of them.
        </p>
      </section>

      <div className="flex flex-wrap gap-3 pt-2">
        <ButtonLink href="/close" variant="secondary">
          Finish this visit
        </ButtonLink>
        <Link href="/archive" className="inline-flex h-11 items-center text-sm font-medium text-primary underline-offset-4 hover:underline">
          See this visit in Archive
        </Link>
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
          <MonoLabel>{index} / {theme.example ? "Example" : "Accepted by you"}</MonoLabel>
          <p className="mt-1 font-display text-lg font-medium">{theme.label}</p>
          <p className="mt-1 text-sm text-ink-soft">
            Source:{" "}
            <Link href={`/archive#${theme.source}`} className="font-medium text-primary underline-offset-4 hover:underline">
              see the sample entry
            </Link>
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <Button variant="secondary" className="h-9 px-3 text-sm" aria-expanded={editing} onClick={() => setEditing((v) => !v)}>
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
