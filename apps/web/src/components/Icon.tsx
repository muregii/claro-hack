import sprite from '../../../../docs/claro-icons.svg?raw';

export type IconName =
  | 'arrow-right' | 'arrow-left' | 'chevron-down' | 'check' | 'close' | 'info' | 'alert' | 'help'
  | 'download' | 'bell' | 'calendar' | 'clock' | 'globe' | 'document' | 'send';

/** Inlines the design-system sprite once so <use href="#id"> works everywhere. */
export function IconSprite() {
  return <div hidden dangerouslySetInnerHTML={{ __html: sprite }} />;
}

/** Decorative icon; pair with a visible label (docs/icons.md). */
export function Icon({ name, size = 24 }: { name: IconName; size?: 20 | 24 | 28 }) {
  return (
    <svg
      className="icon"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      aria-hidden="true"
      focusable="false"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <use href={`#${name}`} />
    </svg>
  );
}
