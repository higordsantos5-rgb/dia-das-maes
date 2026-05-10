declare module 'react' {
  export function useState<T>(initialState: T): [T, (value: T) => void];
  export function useRef<T>(initialValue: T): { current: T };

  export const StrictMode: (props: { children?: unknown }) => unknown;

  const React: {
    StrictMode: typeof StrictMode;
  };

  export default React;
}

declare module 'react-dom/client' {
  export function createRoot(container: Element): {
    render(children: unknown): void;
  };
}

declare module 'react/jsx-runtime' {
  export const jsx: unknown;
  export const jsxs: unknown;
  export const Fragment: unknown;
}

declare namespace JSX {
  interface IntrinsicElements {
    [elementName: string]: any;
  }
}

declare function requestAnimationFrame(callback: (time: number) => void): number;
declare function cancelAnimationFrame(handle: number): void;
