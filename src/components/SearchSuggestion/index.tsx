import classNames from "classnames/bind";
import { Icon } from "design-react-kit";
import type { SearchSuggestionRecord } from "@/graphql/generated";
import styles from "./index.module.scss";

const cn = classNames.bind(styles);

export function SearchSuggestion({
  props,
  onSuggestionClick,
}: {
  props: SearchSuggestionRecord;
  onSuggestionClick: (term: string) => void;
}) {
  const { title, items, id } = props;

  return (
    <div className={cn("wrapper", "container-xxl px-md-4 py-4 px-3")}>
      {title && (
        <p id={`${id}-title`} className={cn("fw-bold")}>
          {title}
        </p>
      )}

      <ul
        aria-label={
          title
            ? `Suggerimenti di ricerca: ${title}`
            : "Suggerimenti di ricerca"
        }
        className={cn("list-unstyled", "p-0 m-0")}
      >
        {items.map((item) => (
          <li key={item.id} className={cn("border-bottom")}>
            <button
              type="button"
              className={cn(
                "suggestion",
                "d-flex align-items-center gap-3 w-100 px-2 py-3 border-0 bg-transparent text-start",
              )}
              onClick={() => onSuggestionClick(item.keyword || "")}
            >
              <Icon
                icon="it-search"
                color="primary"
                size="sm"
                aria-hidden="true"
              />
              <span
                className={cn(
                  "fw-semibold text-primary text-decoration-underline",
                )}
              >
                {item.keyword}
              </span>
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
