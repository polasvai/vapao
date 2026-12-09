import React, { useEffect, useRef } from 'react';
import { MapPin, X, Check } from 'lucide-react';
import { T } from '../i18n/translations';

export function LocationPickerModal({ open, addresses, selectedAddress, onSelect, onClose, lang }) {
  const dialogRef = useRef(null);
  const t = T[lang];

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (open && !dialog.open) {
      dialog.showModal();
    } else if (!open && dialog.open) {
      dialog.close();
    }
  }, [open]);

  return (
    <dialog
      ref={dialogRef}
      closedby="any"
      onCancel={(e) => {
        e.preventDefault();
        onClose();
      }}
      aria-labelledby="location-modal-title"
      className="m-auto w-full max-w-md rounded-3xl bg-white p-5 shadow-2xl border border-brand-secondary/30"
    >
      <div className="flex items-center justify-between pb-3 border-b border-brand-sand">
        <h1 id="location-modal-title" className="text-base font-extrabold text-brand-dark flex items-center gap-2">
          <MapPin className="w-4 h-4 text-brand-primary" />
          {t.deliverTo}
        </h1>
        <button
          type="button"
          onClick={onClose}
          aria-label="Close"
          className="p-1.5 rounded-full hover:bg-brand-sand text-brand-dark"
        >
          <X className="w-4 h-4" />
        </button>
      </div>

      <div className="mt-3 space-y-2">
        {addresses.map((addr) => {
          const active = selectedAddress?.id === addr.id;
          return (
            <button
              key={addr.id}
              type="button"
              onClick={() => {
                onSelect(addr);
                onClose();
              }}
              className={`w-full text-left p-3.5 rounded-2xl border-2 flex items-start justify-between gap-2 transition-all ${
                active
                  ? 'border-brand-primary bg-brand-cream'
                  : 'border-brand-secondary/20 hover:border-brand-secondary'
              }`}
            >
              <div>
                <div className="font-bold text-sm text-brand-dark">
                  {lang === 'bn' ? addr.label_bn : addr.label_en} — {addr.area}
                </div>
                <div className="text-xs text-brand-dark/70 mt-0.5">{addr.details}</div>
              </div>
              {active && <Check className="w-4 h-4 text-brand-primary shrink-0 mt-1" />}
            </button>
          );
        })}
      </div>
    </dialog>
  );
}
