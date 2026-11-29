import type { Text } from '../content/site';

/** Single, consistent marker for information not yet verified in the sources. */
export function Placeholder({ label }: { label: string }) {
  return (
    <span className="placeholder" data-placeholder="">
      [{label}]
    </span>
  );
}

/** Renders a content value that may be a string or a placeholder. */
export function T({ value }: { value: Text }) {
  return typeof value === 'string' ? <>{value}</> : <Placeholder label={value.placeholder} />;
}
