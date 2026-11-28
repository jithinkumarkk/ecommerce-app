import type { ReactNode } from "react";

type AccordionProps = {
  title: string;
  badge?: string;
  children: ReactNode;
  defaultOpen?: boolean;
};

export function Accordion({
  title,
  badge,
  children,
  defaultOpen = false,
}: AccordionProps) {
  return (
    <section className="w-full">
      <details
        open={defaultOpen || undefined}
        className="group w-full rounded-lg border border-gray-200 p-4"
      >
        <summary className="flex cursor-pointer list-none items-center justify-between gap-4">
          <span className="font-medium text-gray-900">
            {title}
          </span>

          <div className="flex items-center gap-3">
            {badge && (
              <span className="rounded-full bg-indigo-50 px-2.5 py-0.5 text-xs font-medium text-indigo-700">
                {badge}
              </span>
            )}

            <span className="text-gray-400 transition-transform duration-200 group-open:rotate-180">
              <b className="inline-block h-0 w-0 border-x-6 border-t-6 border-x-transparent border-t-gray-800" />
            </span>
          </div>
        </summary>

        <div className="mt-3 border-t border-gray-100 pt-3">
          {children}
        </div>
      </details>
    </section>
  );
}