import React, { useEffect } from "react";

export default function Booking() {
  useEffect(() => {
    window.location.replace("https://app.findmyhair.co/b/jack-blends#services");
  }, []);

  return (
    <div className="pt-[62px] h-screen flex items-center justify-center">
      <a href="https://app.findmyhair.co/b/jack-blends#services" className="underline">
        Taking you to booking...
      </a>
    </div>
  );
}
