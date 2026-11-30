"use client";

import { useState } from "react";
import { Check, MapPin, Pencil, UserRound } from "lucide-react";
import { Button } from "@/components/ui/button";

const initialDetails = {
  fullName: "Maya Sharma",
  email: "maya.sharma@example.com",
  phone: "+91 98765 43210",
  address: "24 Rosewood Lane",
  apartment: "",
  city: "Mumbai",
  state: "Maharashtra",
  postalCode: "400050",
};

const inputClassName = "mt-2 h-12 w-full rounded-xl border border-primary/15 bg-cream/70 px-4 text-sm text-text outline-none transition placeholder:text-muted/65 hover:border-primary/30 focus:border-primary focus:bg-white focus:ring-4 focus:ring-primary/10 disabled:border-primary/5 disabled:bg-cream/60 disabled:text-text";

export function PersonalDetailsForm() {
  const [details, setDetails] = useState(initialDetails);
  const [savedDetails, setSavedDetails] = useState(initialDetails);
  const [isEditing, setIsEditing] = useState(false);
  const [saved, setSaved] = useState(false);

  const updateField = (field: keyof typeof initialDetails, value: string) => {
    setDetails((current) => ({ ...current, [field]: value }));
    setSaved(false);
  };

  const cancelEditing = () => {
    setDetails(savedDetails);
    setIsEditing(false);
    setSaved(false);
  };

  return (
    <section className="rounded-3xl border border-primary/10 bg-gradient-to-br from-white via-white to-leaf/35 p-5 shadow-md shadow-primary/5 sm:p-7">
      <div className="flex flex-col justify-between gap-4 border-b border-primary/10 pb-5 sm:flex-row sm:items-end">
        <div>
          <div className="flex items-center gap-3">
            <span className="grid h-11 w-11 place-items-center rounded-2xl bg-primary text-white shadow-sm"><UserRound className="h-5 w-5" /></span>
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-primary">Your information</p>
              <h2 className="mt-1 font-serif text-2xl text-text">Personal details</h2>
            </div>
          </div>
          <p className="mt-1 text-sm text-muted">Preview your contact and delivery information.</p>
        </div>
        {!isEditing && (
          <button type="button" onClick={() => { setIsEditing(true); setSaved(false); }} className="inline-flex h-10 items-center gap-2 rounded-full border border-primary/15 bg-white px-4 text-sm font-semibold text-primary shadow-xs transition-all hover:border-primary/30 hover:bg-leaf hover:shadow-sm">
            <Pencil className="h-4 w-4" />Edit details
          </button>
        )}
      </div>

      {saved && (
        <div role="status" className="mt-5 flex items-center gap-2 rounded-xl border border-primary/10 bg-leaf px-4 py-3 text-sm font-medium text-primary shadow-xs">
          <Check className="h-4 w-4" />Changes saved in this profile preview.
        </div>
      )}

      <form
        className="mt-5"
        onSubmit={(event) => {
          event.preventDefault();
          setSavedDetails(details);
          setIsEditing(false);
          setSaved(true);
        }}
      >
        <div className="mb-4 flex items-center gap-3 text-sm font-semibold text-text"><span className="grid h-8 w-8 place-items-center rounded-xl bg-leaf text-primary"><UserRound className="h-4 w-4" /></span>Contact information</div>
        <div className="grid gap-5 sm:grid-cols-2">
          <label className="text-sm font-medium text-text sm:col-span-2" htmlFor="profile-full-name">Full name
            <input id="profile-full-name" name="fullName" autoComplete="name" required disabled={!isEditing} value={details.fullName} onChange={(event) => updateField("fullName", event.target.value)} className={inputClassName} />
          </label>
          <label className="text-sm font-medium text-text" htmlFor="profile-email">Email address
            <input id="profile-email" name="email" type="email" autoComplete="email" required disabled={!isEditing} value={details.email} onChange={(event) => updateField("email", event.target.value)} className={inputClassName} />
          </label>
          <label className="text-sm font-medium text-text" htmlFor="profile-phone">Phone number
            <input id="profile-phone" name="phone" type="tel" autoComplete="tel" required disabled={!isEditing} value={details.phone} onChange={(event) => updateField("phone", event.target.value)} className={inputClassName} />
          </label>
        </div>

        <div className="mb-4 mt-8 flex items-center gap-3 border-t border-primary/10 pt-6 text-sm font-semibold text-text"><span className="grid h-8 w-8 place-items-center rounded-xl bg-leaf text-primary"><MapPin className="h-4 w-4" /></span>Default delivery address</div>
        <div className="grid gap-5 sm:grid-cols-2">
          <label className="text-sm font-medium text-text sm:col-span-2" htmlFor="profile-address">Street address
            <input id="profile-address" name="address" autoComplete="street-address" required disabled={!isEditing} value={details.address} onChange={(event) => updateField("address", event.target.value)} className={inputClassName} />
          </label>
          <label className="text-sm font-medium text-text sm:col-span-2" htmlFor="profile-apartment">Apartment, suite <span className="font-normal text-muted">(optional)</span>
            <input id="profile-apartment" name="apartment" autoComplete="address-line2" disabled={!isEditing} value={details.apartment} onChange={(event) => updateField("apartment", event.target.value)} className={inputClassName} placeholder="Apartment, floor, etc." />
          </label>
          <label className="text-sm font-medium text-text" htmlFor="profile-city">City
            <input id="profile-city" name="city" autoComplete="address-level2" required disabled={!isEditing} value={details.city} onChange={(event) => updateField("city", event.target.value)} className={inputClassName} />
          </label>
          <label className="text-sm font-medium text-text" htmlFor="profile-state">State
            <input id="profile-state" name="state" autoComplete="address-level1" required disabled={!isEditing} value={details.state} onChange={(event) => updateField("state", event.target.value)} className={inputClassName} />
          </label>
          <label className="text-sm font-medium text-text" htmlFor="profile-postal-code">PIN code
            <input id="profile-postal-code" name="postalCode" autoComplete="postal-code" inputMode="numeric" required disabled={!isEditing} value={details.postalCode} onChange={(event) => updateField("postalCode", event.target.value)} className={inputClassName} />
          </label>
        </div>

        {isEditing && (
          <div className="mt-7 flex flex-col-reverse gap-3 border-t border-primary/10 pt-5 sm:flex-row sm:justify-end">
            <button type="button" onClick={cancelEditing} className="h-11 rounded-full border border-primary/30 bg-white px-5 text-sm font-medium text-primary transition-colors hover:border-primary hover:bg-leaf">Cancel</button>
            <Button type="submit" className="gap-2 rounded-full"><Check className="h-4 w-4" />Save changes</Button>
          </div>
        )}
      </form>
      <p className="mt-5 rounded-xl border border-primary/5 bg-white/70 px-4 py-3 text-xs leading-5 text-muted">This is a UI preview. Changes are held only on this page until profile accounts are connected.</p>
    </section>
  );
}
