import { Select } from "./Select";
import { SearchField } from "./SearchField";
import { Pagination } from "./Pagination";
import { usePageTransition } from "./usePageTransition";
import { ArrowDown, ArrowUp, ChevronDown, Download, X } from "lucide-react";
import {
  Fragment,
  type ReactNode,
  useEffect,
  useId,
  useRef,
  useState,
} from "react";
import { count, download } from "./format";

type Cell = string | number | null;
type Column<T> = {
  label: string;
  sort?: (item: T) => Cell;
  render: (item: T) => ReactNode;
  numeric?: boolean;
  secondary?: boolean;
};

type Listing<T> = {
  title: string;
  pageSize?: number;
  data: T[];
  identify: (item: T) => string;
  describe: (item: T) => string;
  search: (item: T) => string;
  searchLabel: string;
  filters?: Record<string, (item: T) => boolean>;
  filter?: string;
  expanded?: string;
  columns: Column<T>[];
  initialSort: string;
  descending?: boolean;
  detail?: (item: T) => ReactNode;
  exportRow: (item: T) => Cell[];
  exportHeaders: string[];
  empty: string;
  controls?: ReactNode;
};

const collate = new Intl.Collator("en", { numeric: true, sensitivity: "base" });

export function Records<T>({
  title,
  pageSize = 20,
  data,
  identify,
  describe,
  search,
  searchLabel,
  filters,
  filter,
  expanded,
  columns,
  initialSort,
  descending = true,
  detail,
  exportRow,
  exportHeaders,
  empty,
  controls,
}: Listing<T>) {
  const id = useId();
  const [term, setTerm] = useState("");
  const [category, setCategory] = useState(
    filter && filters && Object.hasOwn(filters, filter) ? filter : "",
  );
  const [sort, setSort] = useState({ label: initialSort, descending });
  const [open, setOpen] = useState(expanded ?? "");
  const linkedRow = useRef<HTMLTableRowElement>(null);
  useEffect(() => {
    const row = linkedRow.current;
    if (
      expanded &&
      row &&
      row.getBoundingClientRect().bottom > window.innerHeight - 150
    ) {
      row.scrollIntoView({ block: "start" });
    }
  }, [expanded]);
  const [page, setPage] = useState<number | null>(null);
  const query = term.trim().toLowerCase();
  const accessor = columns.find((column) => column.label === sort.label)?.sort;
  const matching = data.filter(
    (row) =>
      (!category || filters?.[category]?.(row)) &&
      (!query || search(row).toLowerCase().includes(query)),
  );
  if (accessor)
    matching.sort((a, b) => {
      const first = accessor(a);
      const second = accessor(b);
      if (first === null) return second === null ? 0 : 1;
      if (second === null) return -1;
      const order =
        typeof first === "number" && typeof second === "number"
          ? first - second
          : collate.compare(String(first), String(second));
      return sort.descending ? -order : order;
    });
  const pages = Math.max(1, Math.ceil(matching.length / pageSize));
  const selected = open
    ? matching.findIndex((row) => identify(row) === open)
    : -1;
  const current = Math.min(
    page ?? Math.max(0, Math.floor(selected / pageSize)),
    pages - 1,
  );
  const body = usePageTransition<HTMLTableSectionElement>(current);
  const visible = matching.slice(current * pageSize, (current + 1) * pageSize);
  function reset() {
    setTerm("");
    setCategory("");
    setPage(0);
  }
  return (
    <section className="owner-records" aria-labelledby={id}>
      <div className="owner-tools">
        <h2 id={id}>
          {title}{" "}
          <span aria-live="polite">
            {count(matching.length)}
            {matching.length !== data.length && ` of ${count(data.length)}`}
          </span>
        </h2>
        {controls}
        <SearchField
          label={searchLabel}
          value={term}
          onChange={(value) => {
            setTerm(value);
            setPage(0);
          }}
        />
        {filters && (
          <Select
            aria-label={`Filter ${title.toLowerCase()}`}
            value={category}
            onChange={(event) => {
              setCategory(event.target.value);
              setPage(0);
            }}
          >
            <option value="">All {title.toLowerCase()}</option>
            {Object.keys(filters).map((name) => (
              <option key={name}>{name}</option>
            ))}
          </Select>
        )}
        <button
          type="button"
          className="owner-button"
          disabled={!matching.length}
          onClick={() =>
            download(title.toLowerCase().replaceAll(" ", "-"), [
              exportHeaders,
              ...matching.map(exportRow),
            ])
          }
        >
          <Download size={16} /> CSV
        </button>
      </div>
      {visible.length ? (
        <div className="owner-table-wrap">
          <div className="owner-table-viewport">
            <table className="owner-data" aria-labelledby={id}>
              <thead>
                <tr>
                  {columns.map(
                    ({ label, sort: getValue, numeric, secondary }) => {
                      const sorted = label === sort.label;
                      return (
                        <th
                          key={label}
                          scope="col"
                          data-number={numeric}
                          data-secondary={secondary}
                          aria-sort={
                            sorted
                              ? sort.descending
                                ? "descending"
                                : "ascending"
                              : undefined
                          }
                        >
                          {getValue ? (
                            <button
                              type="button"
                              onClick={() => {
                                setSort({
                                  label,
                                  descending: sorted
                                    ? !sort.descending
                                    : !!numeric,
                                });
                                setPage(null);
                              }}
                            >
                              {label}
                              {sorted &&
                                (sort.descending ? (
                                  <ArrowDown size={13} />
                                ) : (
                                  <ArrowUp size={13} />
                                ))}
                            </button>
                          ) : (
                            label
                          )}
                        </th>
                      );
                    },
                  )}
                  {detail && (
                    <th scope="col">
                      <span className="owner-visually-hidden">Details</span>
                    </th>
                  )}
                </tr>
              </thead>
              <tbody ref={body}>
                {visible.map((item, i) => {
                  const key = identify(item);
                  const active = key === open;
                  const detailId = `${id}-details-${i}`;
                  return (
                    <Fragment key={key}>
                      <tr
                        ref={expanded === key ? linkedRow : undefined}
                        className="owner-record"
                        data-expanded={active}
                      >
                        {columns.map((column) => (
                          <td
                            key={column.label}
                            data-number={column.numeric}
                            data-secondary={column.secondary}
                          >
                            {column.render(item)}
                          </td>
                        ))}
                        {detail && (
                          <td className="owner-chevron">
                            <button
                              className="owner-opener"
                              type="button"
                              aria-label={`${active ? "Collapse" : "Expand"} ${describe(item)}`}
                              aria-expanded={active}
                              aria-controls={active ? detailId : undefined}
                              onClick={() => {
                                setPage(current);
                                setOpen(active ? "" : key);
                              }}
                            >
                              <ChevronDown size={17} aria-hidden="true" />
                            </button>
                          </td>
                        )}
                      </tr>
                      {active && detail && (
                        <tr id={detailId} className="owner-expanded">
                          <td colSpan={columns.length + 1}>{detail(item)}</td>
                        </tr>
                      )}
                    </Fragment>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      ) : (
        <div className="owner-empty" role="status">
          {category || query ? (
            <>
              <p>No {title.toLowerCase()} match these filters.</p>
              <button className="owner-button" type="button" onClick={reset}>
                <X size={15} />
                Clear filters
              </button>
            </>
          ) : (
            <p>{empty}</p>
          )}
        </div>
      )}
      {pages > 1 && (
        <Pagination
          label={title + " pages"}
          current={current}
          pages={pages}
          onChange={setPage}
        />
      )}
    </section>
  );
}
