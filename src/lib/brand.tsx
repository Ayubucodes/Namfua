import { Fragment, type ReactNode } from "react";

/** The full legal name is matched first, so it doesn't become "NOT Organisation Tanzania". */
const NAME = /Namfua Organi[sz]ation Tanzania|Namfua/gi;

/** Shows the organisation's name in running text as its abbreviation, NOT, in italics. */
export function brand(text: string): ReactNode {
  const parts = text.split(NAME);
  if (parts.length === 1) return text;
  return parts.map((part, i) => (
    <Fragment key={i}>
      {i > 0 && <em>NOT</em>}
      {part}
    </Fragment>
  ));
}
