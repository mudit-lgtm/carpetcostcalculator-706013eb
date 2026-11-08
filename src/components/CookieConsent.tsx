import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";

const KEY = "ccc-consent";
type W = Window & { gtag?: (...a: unknown[]) => void; adsbygoogle?: { requestNonPersonalizedAds?: number } };

const apply = (granted: boolean) => {
  const v = granted ? "granted" : "denied";
  const w = window as W;
  w.gtag?.("consent", "update", { ad_storage: v, ad_user_data: v, ad_personalization: v, analytics_storage: v });
  if (!granted) {
    w.adsbygoogle = w.adsbygoogle || ([] as unknown as { requestNonPersonalizedAds?: number });
    w.adsbygoogle.requestNonPersonalizedAds = 1;
  }
};

export const CookieConsent = () => {
  const [open, setOpen] = useState(false);
  const [manage, setManage] = useState(false);
  const [personalized, setPersonalized] = useState(false);

  useEffect(() => {
    try { if (!localStorage.getItem(KEY)) setOpen(true); } catch { /* storage blocked */ }
  }, []);

  const save = (granted: boolean) => {
    try { localStorage.setItem(KEY, granted ? "granted" : "denied"); } catch { /* ignore */ }
    apply(granted);
    setOpen(false);
  };

  if (!open) return null;
  return (
    <div role="dialog" aria-label="Cookie consent" className="fixed bottom-0 inset-x-0 z-[60] border-t border-border bg-background shadow-lg p-4">
      <div className="container mx-auto flex flex-col md:flex-row md:items-center gap-3">
        <p className="text-sm text-muted-foreground flex-1">
          Carpet Cost Calculator uses cookies from Google AdSense to show ads, including personalized ads where you allow it. See our <Link to="/privacy/" className="text-primary underline">Privacy Policy</Link>.
        </p>
        {manage ? (
          <div className="flex flex-col sm:flex-row sm:items-center gap-3">
            <label className="flex items-center gap-2 text-sm min-h-[44px]">
              <input type="checkbox" className="h-5 w-5" checked={personalized} onChange={e => setPersonalized(e.target.checked)} />
              Personalized ads
            </label>
            <Button className="min-h-[44px]" onClick={() => save(personalized)}>Save preferences</Button>
          </div>
        ) : (
          <div className="flex gap-2">
            <Button variant="outline" className="min-h-[44px]" onClick={() => setManage(true)}>Manage preferences</Button>
            <Button className="min-h-[44px]" onClick={() => save(true)}>Accept</Button>
          </div>
        )}
      </div>
    </div>
  );
};
