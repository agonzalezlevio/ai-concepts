import 'react';

// Lets components pass CSS variables in the style attribute.
declare module 'react' {
  interface CSSProperties {
    [name: `--${string}`]: string | number | undefined;
  }
}
