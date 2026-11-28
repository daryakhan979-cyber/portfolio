import { Fragment } from "react";
import { isOwner } from "@/lib/citations";

interface AuthorListProps {
  authors: string[];
  ownerNames: string[];
}

/** Comma-separated author list with the site owner's name automatically bolded. */
export function AuthorList({ authors, ownerNames }: AuthorListProps) {
  return (
    <>
      {authors.map((author, index) => (
        <Fragment key={`${author}-${index}`}>
          {index > 0 && (index < authors.length - 1 ? ", " : authors.length === 2 ? " & " : ", & ")}
          {isOwner(author, ownerNames) ? <strong className="font-semibold text-ink">{author}</strong> : author}
        </Fragment>
      ))}
    </>
  );
}
