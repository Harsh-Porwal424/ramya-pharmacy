"use client";

import { useEffect, useRef, useState } from "react";
import { Award, BadgeCheck, CalendarClock, GraduationCap, Languages, X } from "lucide-react";
import { CallButton } from "@/components/ui/CallButton";
import type { Pharmacist } from "@/lib/types";
import { DutyStatus } from "./DutyStatus";
import { PharmacistPortrait } from "./PharmacistAvatar";

export function PharmacistDirectory({ pharmacists }: { pharmacists: Pharmacist[] }) {
  const [selected, setSelected] = useState<Pharmacist | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const openerRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (selected && !dialog.open) dialog.showModal();
    if (!selected && dialog.open) dialog.close();
  }, [selected]);

  const openProfile = (p: Pharmacist, opener: HTMLButtonElement) => {
    openerRef.current = opener;
    setSelected(p);
  };

  const handleClose = () => {
    setSelected(null);
    openerRef.current?.focus();
  };

  return (
    <>
      <ul className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
        {pharmacists.map((p) => (
          // Each card is a 4-row subgrid (portrait, name, facts, action) so rows
          // line up across cards even when a name or role wraps.
          <li key={p.id} className="row-span-4 grid min-w-0 grid-cols-1 grid-rows-subgrid">
            <article className="row-span-4 grid min-w-0 grid-cols-1 grid-rows-subgrid gap-0 overflow-hidden rounded-2xl border border-line bg-white shadow-card transition-[box-shadow,transform] duration-200 hover:-translate-y-0.5 hover:shadow-lift">
              <div className="relative">
                <PharmacistPortrait pharmacist={p} align="bottom" className="aspect-[4/3] w-full" />
                <div className="absolute top-3 left-3">
                  <DutyStatus shift={p.shift} />
                </div>
                {p.featured && (
                  <span className="absolute top-3 right-3 rounded-full bg-navy-900 px-2.5 py-1 text-[11px] font-semibold tracking-wide text-white uppercase">
                    In charge
                  </span>
                )}
              </div>
              <div className="px-5 pt-4">
                <h3 className="text-[17px] leading-snug font-bold text-navy-950">{p.name}</h3>
                <p className="mt-1 text-sm leading-snug font-medium text-navy-700">{p.role}</p>
              </div>
              <dl className="space-y-2 px-5 pt-4 text-sm text-body">
                <div className="grid grid-cols-[1rem_1fr] items-start gap-2.5">
                  <dt className="sr-only">Qualification</dt>
                  <GraduationCap className="mt-0.5 h-4 w-4 text-leaf-700" aria-hidden="true" />
                  <dd>{p.qualification}</dd>
                </div>
                <div className="grid grid-cols-[1rem_1fr] items-start gap-2.5">
                  <dt className="sr-only">Experience</dt>
                  <Award className="mt-0.5 h-4 w-4 text-leaf-700" aria-hidden="true" />
                  <dd>{p.experienceYears}+ years experience</dd>
                </div>
                <div className="grid grid-cols-[1rem_1fr] items-start gap-2.5">
                  <dt className="sr-only">Languages</dt>
                  <Languages className="mt-0.5 h-4 w-4 text-leaf-700" aria-hidden="true" />
                  <dd>{p.languages.join(", ")}</dd>
                </div>
              </dl>
              <div className="self-end px-5 pt-5 pb-5">
                <button
                  type="button"
                  onClick={(e) => openProfile(p, e.currentTarget)}
                  className="inline-flex h-10 w-full items-center justify-center rounded-full border-[1.5px] border-navy-900 text-sm font-semibold text-navy-900 transition-colors hover:bg-navy-900 hover:text-white"
                  aria-haspopup="dialog"
                >
                  View profile<span className="sr-only">: {p.name}</span>
                </button>
              </div>
            </article>
          </li>
        ))}
      </ul>

      <dialog
        ref={dialogRef}
        onClose={handleClose}
        onClick={(e) => e.target === dialogRef.current && dialogRef.current?.close()}
        aria-labelledby="profile-title"
        className="m-auto w-[min(860px,calc(100vw-2rem))] max-w-none overflow-hidden rounded-2xl bg-white p-0 shadow-2xl backdrop:bg-transparent"
      >
        {selected && <ProfileBody p={selected} onClose={() => dialogRef.current?.close()} />}
      </dialog>
    </>
  );
}

function ProfileBody({ p, onClose }: { p: Pharmacist; onClose: () => void }) {
  return (
    <div className="grid max-h-[calc(100dvh-2rem)] overflow-y-auto md:grid-cols-[240px_1fr]">
      <div className="relative">
        <PharmacistPortrait pharmacist={p} className="aspect-[16/9] h-full w-full md:aspect-auto md:min-h-full" />
        <div className="absolute bottom-3 left-3">
          <DutyStatus shift={p.shift} />
        </div>
      </div>
      <div className="relative p-6 sm:p-8">
        <button
          type="button"
          onClick={onClose}
          className="absolute top-3 right-3 inline-flex h-10 w-10 items-center justify-center rounded-full text-navy-900 hover:bg-tint-100"
          aria-label="Close profile"
          autoFocus
        >
          <X className="h-5 w-5" aria-hidden="true" />
        </button>
        <p className="text-sm font-semibold text-leaf-700">{p.role}</p>
        <h2 id="profile-title" className="mt-1 pr-10 text-2xl font-bold">
          {p.name}
        </h2>
        <p className="mt-1 font-medium text-navy-700">{p.qualification}</p>
        <p className="mt-4 leading-relaxed text-body">{p.bio}</p>

        <dl className="mt-6 grid gap-4 rounded-xl bg-tint-100 p-4 text-sm sm:grid-cols-2">
          <div>
            <dt className="flex items-center gap-1.5 text-muted">
              <BadgeCheck className="h-4 w-4" aria-hidden="true" /> Registration No.
            </dt>
            <dd className="mt-0.5 font-semibold text-navy-950 tabular-nums">{p.registrationNumber}</dd>
            <dd className="text-xs text-muted">{p.registrationAuthority}</dd>
          </div>
          <div>
            <dt className="flex items-center gap-1.5 text-muted">
              <CalendarClock className="h-4 w-4" aria-hidden="true" /> Duty hours
            </dt>
            <dd className="mt-0.5 font-semibold text-navy-950">{p.shift.label}</dd>
          </div>
        </dl>

        <div className="mt-6 grid gap-6 sm:grid-cols-2">
          <div>
            <h3 className="text-sm font-semibold tracking-wide text-navy-950 uppercase">Qualifications</h3>
            <ul className="mt-2 space-y-1.5 text-sm text-body">
              {p.qualifications.map((q) => (
                <li key={q} className="flex gap-2">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-leaf-500" aria-hidden="true" />
                  {q}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="text-sm font-semibold tracking-wide text-navy-950 uppercase">Areas of focus</h3>
            <ul className="mt-2 flex flex-wrap gap-2">
              {p.expertise.map((x) => (
                <li key={x} className="rounded-full bg-mint-100 px-3 py-1 text-[13px] font-medium text-leaf-900">
                  {x}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-7 flex flex-wrap items-center gap-3 border-t border-line pt-5">
          <CallButton label="Ask a pharmacist" showNumber />
          <span className="text-sm text-muted">Speaks {p.languages.join(", ")}</span>
        </div>
      </div>
    </div>
  );
}
