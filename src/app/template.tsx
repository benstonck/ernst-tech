import { ViewTransition } from "react";

/** Fades and lifts each page in on navigation. The styles are in globals.css. */
export default function Template({ children }: { children: React.ReactNode }) {
  return (
    <ViewTransition enter="page" exit="page" default="none">
      <div>{children}</div>
    </ViewTransition>
  );
}
