"use client";

import Image from "next/image";
import { useEffect, useMemo, useRef, useState } from "react";
import {
  STACCATO_2011_MODELS,
  STACCATO_HD_MODELS,
  STACCATO_MODELS,
  type StaccatoModel,
} from "@/lib/staccato-models";
import { STORE_PHONE_DISPLAY, STORE_PHONE_TEL } from "@/lib/site-config";
import s from "./staccato.module.css";

const specRows = [
  { key: "barrel", label: "Barrel" },
  { key: "overallLength", label: "Overall length" },
  { key: "height", label: "Height" },
  { key: "weight", label: "Weight" },
  { key: "frame", label: "Frame" },
  { key: "capacity", label: "Capacity" },
] as const;

function Plus() {
  return <span className={s.plus} aria-hidden="true" />;
}

export function StaccatoLineup({ phoneTel = STORE_PHONE_TEL }: { phoneTel?: string }) {
  const [selected, setSelected] = useState<boolean[]>(() =>
    STACCATO_MODELS.map((model) => Boolean(model.defaultCompared)),
  );
  const [compareOpen, setCompareOpen] = useState(false);
  const [wide, setWide] = useState(false);
  const [overflow, setOverflow] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);
  const compareRef = useRef<HTMLDetailsElement>(null);
  const firstCheckRef = useRef<HTMLInputElement>(null);

  const selectedItems = useMemo(
    () => STACCATO_MODELS.filter((_, index) => selected[index]),
    [selected],
  );

  useEffect(() => {
    const node = scrollRef.current;
    if (!node) return;

    function updateOverflow() {
      const current = scrollRef.current;
      const limit = window.matchMedia("(max-width:639px)").matches ? 2 : 4;
      setWide(selectedItems.length > limit);
      if (!current || selectedItems.length === 0) {
        setOverflow(false);
        return;
      }
      setOverflow(current.scrollWidth > current.clientWidth + 1);
    }

    updateOverflow();
    window.addEventListener("resize", updateOverflow);
    return () => window.removeEventListener("resize", updateOverflow);
  }, [selectedItems.length, compareOpen]);

  useEffect(() => {
    function revealHash() {
      const id = window.location.hash.slice(1);
      if (!id) return;
      const target = document.getElementById(id);
      if (!target) return;
      if (target instanceof HTMLDetailsElement) target.open = true;
      if (STACCATO_MODELS.some((model) => model.anchor === id)) {
        const modelDetails = target.querySelector("details");
        if (modelDetails instanceof HTMLDetailsElement) modelDetails.open = true;
      }
      let parent = target.parentElement;
      while (parent) {
        if (parent instanceof HTMLDetailsElement) parent.open = true;
        parent = parent.parentElement;
      }
      if (id === "staccato-comparison") setCompareOpen(true);
      const group = target.closest(`.${s.lineupCards}`);
      if (group instanceof HTMLElement && group.scrollWidth > group.clientWidth) {
        group.scrollLeft += target.getBoundingClientRect().left - group.getBoundingClientRect().left - 20;
      }
    }

    function onHashLinkClick(event: MouseEvent) {
      const link = (event.target as HTMLElement | null)?.closest('a[href^="#"]');
      if (!(link instanceof HTMLAnchorElement)) return;
      const id = link.getAttribute("href")?.slice(1);
      if (!id) return;
      const target = document.getElementById(id);
      if (!target) return;
      const group = target.closest(`.${s.lineupCards}`);
      if (group instanceof HTMLElement && group.scrollWidth > group.clientWidth) {
        group.scrollLeft += target.getBoundingClientRect().left - group.getBoundingClientRect().left - 20;
      }
      window.requestAnimationFrame(revealHash);
    }

    revealHash();
    window.addEventListener("hashchange", revealHash);
    document.addEventListener("click", onHashLinkClick);
    return () => {
      window.removeEventListener("hashchange", revealHash);
      document.removeEventListener("click", onHashLinkClick);
    };
  }, []);

  function toggle(index: number) {
    setSelected((current) => {
      const next = current.map((value, i) => (i === index ? !value : value));
      if (next[index]) setCompareOpen(true);
      return next;
    });
  }

  function clearSelection() {
    setSelected(STACCATO_MODELS.map(() => false));
    firstCheckRef.current?.focus({ preventScroll: true });
  }

  function onCardClick(event: React.MouseEvent<HTMLElement>, index: number) {
    const target = event.target as HTMLElement;
    if (target.closest("a,button,input,label,summary,details")) return;
    const selection = window.getSelection();
    if (selection && !selection.isCollapsed && event.currentTarget.contains(selection.anchorNode)) {
      return;
    }
    toggle(index);
  }

  const selectedCount = selectedItems.length;
  const status =
    selectedCount === 0
      ? "No models selected."
      : `${selectedCount} ${selectedCount === 1 ? "model" : "models"} selected. Tap a model name to see its details.`;

  function renderCard(item: StaccatoModel, index: number) {
    const checkId = `compare-${item.anchor}`;
    const isHd = item.family === "hd";
    return (
      <article
        key={item.model}
        id={item.anchor}
        className={[s.selectCard, s.mergedCard, isHd ? undefined : s.photoCard]
          .filter(Boolean)
          .join(" ")}
        onClick={(event) => onCardClick(event, index)}
      >
        <label className={s.mergedPhoto} htmlFor={checkId}>
          <Image
            src={item.image}
            alt={item.imageAlt}
            width={1200}
            height={800}
            sizes="(min-width: 1200px) 18vw, (min-width: 640px) 33vw, 78vw"
            className={s.cardImage}
          />
        </label>
        <div className={[s.cardTop, s.mergedTop].join(" ")}>
          <h3 className={s.cardName}>
            <label htmlFor={checkId} className={s.mergedName}>
              {item.shortName}
            </label>
          </h3>
          <input
            ref={index === 0 ? firstCheckRef : undefined}
            id={checkId}
            type="checkbox"
            className={s.compareCheck}
            checked={selected[index]}
            aria-controls="staccato-comparison"
            aria-label={`Compare ${item.shortName}`}
            onChange={() => toggle(index)}
          />
        </div>
        <span className={s.mergedTag}>{item.tag}</span>
        <details className={s.modelInfo}>
          <summary>
            Model details <Plus />
          </summary>
          <p className={s.copy}>{item.copy}</p>
          <a className={s.modelCall} href={`tel:${phoneTel}`}>
            Call for today&apos;s price:{" "}
            <span className={s.modelCallPhone}>{STORE_PHONE_DISPLAY}</span>
          </a>
        </details>
      </article>
    );
  }

  return (
    <>
      <details className={s.inlineDetails}>
        <summary>
          About our Oklahoma City Staccato lineup <Plus />
        </summary>
        <p className={s.intro}>
          Looking for a Staccato for sale in OKC? Rainier Arms OKC is a Staccato dealer in Oklahoma
          City. Handle optic-ready pistols in the showroom, talk optics with the floor team, and call
          for today&apos;s price.
        </p>
      </details>

      <p className={s.compareHelp}>Tick checkboxes to compare models.</p>

      <div className={s.lineupAll}>
        <div className={[s.lineupGroup, s.lineupHd].join(" ")}>
          <h3 className={s.lineupHead} id="lineup-hd">
            Staccato HD <span>The HD Series</span>
          </h3>
          <div
            className={[s.cards, s.lineupCards, s.lineupCards5].join(" ")}
            role="group"
            aria-labelledby="lineup-hd"
          >
            {STACCATO_HD_MODELS.map((item) =>
              renderCard(item, STACCATO_MODELS.findIndex((model) => model.anchor === item.anchor)),
            )}
          </div>
          <p className={s.swipeHint}>Swipe to see more models.</p>
        </div>

        <div className={s.lineupGroup}>
          <h3 className={s.lineupHead} id="lineup-2011">
            Staccato 2011 <span>The original Staccato models</span>
          </h3>
          <div
            className={[s.cards, s.lineupCards, s.lineupCards6].join(" ")}
            role="group"
            aria-labelledby="lineup-2011"
          >
            {STACCATO_2011_MODELS.map((item) =>
              renderCard(item, STACCATO_MODELS.findIndex((model) => model.anchor === item.anchor)),
            )}
          </div>
          <p className={s.swipeHint}>Swipe to see more models.</p>
        </div>
      </div>

      <details
        className={s.compare}
        id="staccato-comparison"
        ref={compareRef}
        open={compareOpen}
        onToggle={(event) => setCompareOpen(event.currentTarget.open)}
      >
        <summary>
          <span>
            Compare selected models <span className={s.count}>{selectedCount}</span>
          </span>{" "}
          <Plus />
        </summary>
        <div className={s.cmpHead}>
          <div>
            <p className={s.cmpStatus}>Tick the models above to compare their specifications.</p>
            <p className={s.cmpStatus} aria-live="polite" aria-atomic="true">
              {status}
            </p>
          </div>
          <button
            type="button"
            className={s.cmpClear}
            disabled={selectedCount === 0}
            onClick={clearSelection}
          >
            Clear selection
          </button>
        </div>
        <div
          className={s.cmpScroll}
          ref={scrollRef}
          hidden={selectedCount === 0}
          tabIndex={overflow ? 0 : undefined}
          role={overflow ? "region" : undefined}
          aria-label={overflow ? "Selected model comparison, scroll horizontally" : undefined}
        >
          <table
            className={wide ? s.cmpWide : undefined}
            style={{ ["--cmp-count" as string]: String(selectedCount) }}
          >
            <caption className={s.srOnly}>Selected Staccato models compared side by side</caption>
            <thead>
              <tr>
                <td>Model</td>
                {selectedItems.map((item) => (
                  <th scope="col" key={item.model}>
                    <span className={s.cmpFamily}>{item.familyLabel}</span>
                    <a href={`#${item.anchor}`}>{item.shortName}</a>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {specRows.map((row) => (
                <tr key={row.key}>
                  <th scope="row">{row.label}</th>
                  {selectedItems.map((item) => (
                    <td key={item.model}>{item[row.key]}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className={s.cmpEmpty} hidden={selectedCount !== 0}>
          Tick two or more models above to compare them side by side.
        </p>
        <p className={s.cmpSource}>Specs from Staccato, checked December 30, 2026. All models 9mm.</p>
      </details>
    </>
  );
}
