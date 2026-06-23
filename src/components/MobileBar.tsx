import { Phone, CalendarCheck } from "lucide-react";
import { telLink, waDefault } from "@/lib/clinic";

export default function MobileBar() {
  return (
    <div
      className="fixed inset-x-0 bottom-0 z-40 border-t border-line bg-paper/95 backdrop-blur-md sm:hidden"
      role="region"
      aria-label="Quick contact"
    >
      <div className="flex items-stretch">
        <a
          href={waDefault}
          target="_blank"
          rel="noopener noreferrer"
          className="flex flex-1 items-center justify-center gap-2 bg-ember py-3.5 text-[0.92rem] font-semibold text-white"
        >
          <CalendarCheck size={16} aria-hidden="true" />
          Book online
        </a>
        <a
          href={telLink}
          className="flex items-center justify-center gap-2 border-l border-white/20 bg-teal px-6 py-3.5 text-[0.92rem] font-semibold text-white"
          aria-label="Call the clinic"
        >
          <Phone size={16} aria-hidden="true" />
          Call
        </a>
      </div>
    </div>
  );
}
