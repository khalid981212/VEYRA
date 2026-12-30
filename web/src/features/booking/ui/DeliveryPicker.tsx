'use client';

import { useState } from 'react';
import type { PublicBranch } from '@/features/catalog/model/types';
import { useI18n } from '@/shared/i18n/I18nProvider';
import { money } from '@/shared/lib/format';
import { Icon } from '@/shared/ui/Icon';
import { useAuth } from '@/features/auth/hooks/useAuth';
import { useAddresses } from '@/features/account/hooks/useAccount';
import { addressText } from '@/features/account/model/rules';
import { deliveryEstimate, parseLatLng, type LocationDraft } from '../model/rules';

// توصيل المركبة للعميل وقت الاستلام / استلامها منه وقت الإرجاع - الموقع من رابط خرائط أو الموقع الحالي
export function DeliveryPicker({ branch, currency, delivery, collection, onDelivery, onCollection }: {
  branch: PublicBranch;
  currency: string;
  delivery: LocationDraft;
  collection: LocationDraft;
  onDelivery: (d: LocationDraft) => void;
  onCollection: (d: LocationDraft) => void;
}) {
  const { t, fmt, lang } = useI18n();
  const radius = branch.deliveryRadiusKm ?? 50;
  const pricing = branch.deliveryFeePerKm
    ? fmt(t.dlv.pricingPerKm, { base: money(branch.deliveryBaseFee ?? 0, currency, lang), km: money(branch.deliveryFeePerKm, currency, lang) })
    : fmt(t.dlv.pricingFixed, { fee: money(branch.deliveryBaseFee ?? 0, currency, lang) });

  return (
    <div className="ins-block dlv-block">
      <h3><Icon name="local_shipping" /> {t.dlv.title}</h3>
      <p className="muted small">{pricing} · {fmt(t.dlv.radius, { n: radius })}</p>
      <LocationBlock kind="delivery" branch={branch} currency={currency} value={delivery} onChange={onDelivery} />
      <LocationBlock kind="collection" branch={branch} currency={currency} value={collection} onChange={onCollection}
        copyFrom={delivery.on && delivery.latitude != null ? delivery : undefined} />
    </div>
  );
}

function LocationBlock({ kind, branch, currency, value, onChange, copyFrom }: {
  kind: 'delivery' | 'collection';
  branch: PublicBranch;
  currency: string;
  value: LocationDraft;
  onChange: (d: LocationDraft) => void;
  copyFrom?: LocationDraft;
}) {
  const { t, fmt, lang } = useI18n();
  const [link, setLink] = useState('');
  const [problem, setProblem] = useState<'link' | 'geo' | null>(null);
  const [locating, setLocating] = useState(false);
  const { status } = useAuth();
  const saved = useAddresses(status === 'authenticated');
  const pinned = value.latitude != null && value.longitude != null;
  const estimate = pinned ? deliveryEstimate(branch, { latitude: value.latitude!, longitude: value.longitude! }) : null;

  const fromLink = (text: string) => {
    setLink(text);
    if (!text.trim()) return;
    const p = parseLatLng(text);
    setProblem(p ? null : 'link');
    if (p) onChange({ ...value, ...p });
  };

  const locate = () => {
    if (!navigator.geolocation) return setProblem('geo');
    setLocating(true);
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setLocating(false);
        setProblem(null);
        onChange({ ...value, latitude: Math.round(pos.coords.latitude * 1e6) / 1e6, longitude: Math.round(pos.coords.longitude * 1e6) / 1e6 });
      },
      () => { setLocating(false); setProblem('geo'); },
      { enableHighAccuracy: true, timeout: 12_000 }
    );
  };

  return (
    <div className={`dlv-card ${value.on ? 'on' : ''}`}>
      <label className="dlv-head">
        <span className="ins-shield"><Icon name={kind === 'delivery' ? 'local_shipping' : 'assignment_return'} /></span>
        <span className="ins-title">
          <b>{kind === 'delivery' ? t.dlv.delivery : t.dlv.collection}</b>
          <small className="muted">{kind === 'delivery' ? t.dlv.deliveryHint : t.dlv.collectionHint}</small>
        </span>
        <input type="checkbox" className="switch" checked={value.on} onChange={(e) => onChange({ ...value, on: e.target.checked })} />
      </label>

      {value.on && (
        <div className="dlv-body">
          {copyFrom && !pinned && (
            <button type="button" className="linklike small" onClick={() => onChange({ ...copyFrom, on: true })}>
              <Icon name="content_copy" /> {t.dlv.sameAddress}
            </button>
          )}
          {!!saved.data?.length && (
            <div className="dlv-saved" role="group" aria-label={t.addr.saved}>
              {saved.data.map((a) => {
                const active = value.latitude === a.latitude && value.longitude === a.longitude;
                return (
                  <button type="button" key={a.id} className={`chip ${active ? 'active' : ''}`} aria-pressed={active}
                    onClick={() => { setProblem(null); onChange({ ...value, address: addressText(a), latitude: a.latitude, longitude: a.longitude }); }}>
                    <Icon name="home_pin" /> {a.label}
                  </button>
                );
              })}
            </div>
          )}
          <label className="field"><span>{t.dlv.address}</span>
            <textarea rows={2} maxLength={300} value={value.address} placeholder={t.dlv.addressHint} onChange={(e) => onChange({ ...value, address: e.target.value })} />
          </label>
          <div className="dlv-locate">
            <label className="field"><span>{t.dlv.mapLink}</span>
              <input dir="ltr" value={link} placeholder="https://maps.google.com/…" onChange={(e) => fromLink(e.target.value)} />
            </label>
            <button type="button" className="btn btn-ghost" onClick={locate} disabled={locating}>
              {locating ? <span className="spinner spinner-sm" /> : <Icon name="my_location" />} {t.dlv.useMyLocation}
            </button>
          </div>
          {problem && <p className="form-error small"><Icon name="error" /> {problem === 'link' ? t.dlv.badLink : t.dlv.geoFailed}</p>}
          {pinned && estimate && (
            <p className={`dlv-estimate ${estimate.inRange ? '' : 'bad'}`}>
              <Icon name={estimate.inRange ? 'pin_drop' : 'wrong_location'} />
              <span dir="ltr">{value.latitude!.toFixed(5)}, {value.longitude!.toFixed(5)}</span>
              {' · '}
              {estimate.inRange
                ? fmt(t.dlv.estimate, { km: estimate.km, fee: money(estimate.fee, currency, lang) })
                : fmt(t.dlv.outOfRange, { km: estimate.km, n: branch.deliveryRadiusKm ?? 50 })}
              <a href={`https://www.google.com/maps?q=${value.latitude},${value.longitude}`} target="_blank" rel="noopener noreferrer">{t.dlv.check}</a>
            </p>
          )}
          {!pinned && <p className="muted small"><Icon name="info" /> {t.dlv.needPin}</p>}
        </div>
      )}
    </div>
  );
}
