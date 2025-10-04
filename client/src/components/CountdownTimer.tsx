import { useState, useEffect } from "react";
import { useQuery } from "@tanstack/react-query";

interface PromoData {
  promo_active: boolean;
  promo_ends_at: string;
  original_price: number;
  discounted_price: number;
  discount_percent: number;
}

export function CountdownTimer() {
  const { data: promo } = useQuery<PromoData>({
    queryKey: ["/api/promo"],
    refetchInterval: 5 * 60 * 1000,
  });

  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0
  });

  useEffect(() => {
    if (!promo?.promo_ends_at) return;

    const calculateTimeLeft = () => {
      const now = new Date().getTime();
      const end = new Date(promo.promo_ends_at).getTime();
      const difference = end - now;

      if (difference > 0) {
        setTimeLeft({
          days: Math.floor(difference / (1000 * 60 * 60 * 24)),
          hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
          minutes: Math.floor((difference / 1000 / 60) % 60),
          seconds: Math.floor((difference / 1000) % 60)
        });
      } else {
        setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0 });
      }
    };

    calculateTimeLeft();
    const timer = setInterval(calculateTimeLeft, 1000);

    return () => clearInterval(timer);
  }, [promo?.promo_ends_at]);

  if (!promo?.promo_active) return null;

  return (
    <div className="flex items-center gap-2 text-sm font-medium">
      <span className="text-muted-foreground">Offer ends in:</span>
      <div className="flex items-center gap-1">
        {timeLeft.days > 0 && (
          <>
            <span className="bg-primary/10 px-2 py-1 rounded text-primary font-bold">{timeLeft.days}d</span>
          </>
        )}
        <span className="bg-primary/10 px-2 py-1 rounded text-primary font-bold">{timeLeft.hours}h</span>
        <span className="bg-primary/10 px-2 py-1 rounded text-primary font-bold">{timeLeft.minutes}m</span>
        <span className="bg-primary/10 px-2 py-1 rounded text-primary font-bold">{timeLeft.seconds}s</span>
      </div>
    </div>
  );
}
