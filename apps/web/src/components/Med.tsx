import type { ElementType } from 'react';

/**
 * Renders one care-team string verbatim. `data-medical` marks it for the clinical
 * boundary tests, which check the text exists exactly in the sample data.
 * Children are intentionally not accepted: the content must be the data string.
 */
export function Med({
  as: Tag = 'span',
  text,
  ...rest
}: { as?: ElementType; text: string; id?: string; className?: string; lang?: string }) {
  return (
    <Tag data-medical="" {...rest}>
      {text}
    </Tag>
  );
}
