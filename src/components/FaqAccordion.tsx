import { ChevronDown } from 'lucide-react';
import { FaqItem } from '../data/faq';

interface FaqAccordionProps {
  items: FaqItem[];
}

export function FaqAccordion({ items }: FaqAccordionProps) {
  return (
    <div className="divide-y divide-[#1E3A8A]/55 border-y border-[#1E3A8A]/55">
      {items.map((item, idx) => (
        <details key={item.id} open={idx === 0} className="group py-5 open:pb-7">
          <summary className="flex cursor-pointer list-none items-start justify-between gap-6 text-left text-base font-medium text-[#FFFFFF] transition-colors hover:text-[#38BDF8] sm:text-lg [&::-webkit-details-marker]:hidden">
            <span className="flex items-baseline gap-4">
              <span className="font-mono text-xs tabular-nums text-[#38BDF8]">
                {String(idx + 1).padStart(2, '0')}
              </span>
              <span>{item.question}</span>
            </span>
            <ChevronDown
              className="mt-1 h-5 w-5 shrink-0 text-[#0066FF] transition-transform duration-200 group-open:rotate-180"
              aria-hidden="true"
            />
          </summary>
          <p className="mt-3 pl-8 text-sm leading-relaxed text-[#A7A7A7] sm:pl-9 sm:text-[0.95rem]">
            {item.answer}
          </p>
        </details>
      ))}
    </div>
  );
}
