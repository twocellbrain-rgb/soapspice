import { motion, useReducedMotion } from 'framer-motion';

export type FormulaFlowMaterial = {
  id: string;
  name: string;
  weightGrams: number;
  kind: 'oil' | 'naoh' | 'liquid' | 'fragrance';
};

type FormulaAmountFlowProps = {
  title: string;
  description: string;
  materials: FormulaFlowMaterial[];
  testId: string;
};

const kindLabels: Record<FormulaFlowMaterial['kind'], string> = {
  oil: 'Oil',
  naoh: 'NaOH',
  liquid: 'Liquid',
  fragrance: 'Fragrance',
};

const kindColors: Record<FormulaFlowMaterial['kind'], string> = {
  oil: 'hsl(var(--primary))',
  naoh: 'hsl(var(--accent))',
  liquid: 'hsl(199 68% 57%)',
  fragrance: 'hsl(338 64% 62%)',
};

export default function FormulaAmountFlow({
  title,
  description,
  materials,
  testId,
}: FormulaAmountFlowProps) {
  const prefersReducedMotion = useReducedMotion();
  const totalGrams = materials.reduce(
    (total, material) => total + (Number.isFinite(material.weightGrams) ? Math.max(0, material.weightGrams) : 0),
    0,
  );
  const hasWeights = totalGrams > 0;

  return (
    <section
      aria-labelledby={`${testId}-title`}
      className="print-hide rounded-2xl border border-[hsl(var(--primary)/.2)] bg-[hsl(var(--secondary)/.28)] p-4 sm:p-5"
      data-testid={testId}
      data-total-weight-grams={totalGrams}
    >
      <header className="flex flex-col gap-1 sm:flex-row sm:items-end sm:justify-between sm:gap-4">
        <h3 id={`${testId}-title`} className="font-bold text-[hsl(var(--foreground))]">{title}</h3>
        <p className="text-xs leading-5 text-[hsl(var(--muted-foreground))]">{description}</p>
      </header>

      {!hasWeights ? (
        <p className="mt-4 rounded-xl border border-dashed border-[hsl(var(--border))] bg-white/70 px-4 py-3 text-sm text-[hsl(var(--muted-foreground))]" data-testid={`${testId}-empty`}>
          Enter ingredient weights to see the blend take shape.
        </p>
      ) : (
        <ul className="mt-4 grid gap-3 sm:grid-cols-2" data-testid={`${testId}-items`}>
          {materials.map((material, index) => {
            const safeWeight = Number.isFinite(material.weightGrams) ? Math.max(0, material.weightGrams) : 0;
            const share = totalGrams > 0 ? (safeWeight / totalGrams) * 100 : 0;

            return (
              <li
                key={material.id}
                className="rounded-xl border border-[hsl(var(--border))] bg-white/85 p-3"
                data-testid={`${testId}-item-${material.id}`}
              >
                <div className="flex items-center gap-2">
                  <span
                    aria-hidden="true"
                    className="h-2.5 w-2.5 shrink-0 rounded-full"
                    style={{ backgroundColor: kindColors[material.kind] }}
                  />
                  <span className="min-w-0 flex-1 truncate text-sm font-semibold">{material.name}</span>
                  <span className="shrink-0 rounded-full bg-[hsl(var(--background))] px-2 py-1 text-[10px] font-bold uppercase tracking-wide text-[hsl(var(--muted-foreground))]">
                    {kindLabels[material.kind]}
                  </span>
                  <span className="w-12 shrink-0 text-right font-data text-xs font-bold text-[hsl(var(--foreground))]" data-testid={`${testId}-share-${material.id}`}>
                    {share.toFixed(1)}%
                  </span>
                </div>
                <div
                  className="mt-2 h-2 overflow-hidden rounded-full bg-[hsl(var(--background))]"
                  role="progressbar"
                  aria-label={`${material.name} share of ${title.toLowerCase()}`}
                  aria-valuemin={0}
                  aria-valuemax={100}
                  aria-valuenow={Number(share.toFixed(1))}
                >
                  <motion.div
                    className="h-full w-full rounded-full"
                    style={{ backgroundColor: kindColors[material.kind], transformOrigin: 'left center' }}
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: share / 100 }}
                    transition={{
                      duration: prefersReducedMotion ? 0 : 0.65,
                      delay: prefersReducedMotion ? 0 : Math.min(index * 0.055, 0.33),
                      ease: [0.22, 1, 0.36, 1],
                    }}
                  />
                </div>
              </li>
            );
          })}
        </ul>
      )}
      <p className="mt-3 text-xs leading-5 text-[hsl(var(--muted-foreground))]">
        Bar lengths show each material’s share of the displayed weights. Use the exact amounts in the formula table.
      </p>
    </section>
  );
}
