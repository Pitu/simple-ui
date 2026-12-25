import { useEffect, useRef, useState, type ReactNode } from "react";
import { Info, Plus, Star, ChevronDown, LogIn } from "lucide-react";
import {
  Checkbox,
  Switch,
  RadioGroup,
  Textarea,
  Tooltip,
  Toast,
  Spinner,
  Skeleton,
  DropdownMenu,
  Combobox,
  MultiSelect,
  type Bucket,
  ActivityChart,
  Breakdown,
  Button,
  CampaignName,
  CopyLink,
  CountFilter,
  Dialog,
  EventRow,
  Fact,
  Field,
  IconButton,
  LastPlay,
  Meter,
  Tabs,
  Alert,
  Notice,
  Pagination,
  Panel,
  Person,
  Popover,
  SearchField,
  Select,
  Share,
  Status,
  SwitchGroup,
} from "./components";
import { Directory, LoginExample, Players } from "./Demo";
import { users, campaigns, day, today, seriesHistory } from "./samples";

function Example({
  title,
  names,
  children,
  plain = false,
}: {
  title: string;
  names: string;
  children: ReactNode;
  plain?: boolean;
}) {
  return (
    <section className="example">
      <div>
        <h2>{title}</h2>
        <p>{names}</p>
      </div>
      <div className={plain ? "specimen" : "specimen owner-composition"}>
        {children}
      </div>
    </section>
  );
}

function Actions() {
  const [count, setCount] = useState(0);
  const [saving, save] = useState(false);
  useEffect(() => {
    if (!saving) return;
    const timer = window.setTimeout(() => save(false), 1800);
    return () => window.clearTimeout(timer);
  }, [saving]);
  const [favorite, toggle] = useState(false);
  return (
    <Example title="Actions" names="Button · IconButton">
      <div className="sample-line">
        <Button variant="primary" onClick={() => setCount(count + 1)}>
          <Plus size={16} />
          Add player
        </Button>
        <Button disabled={!count} onClick={() => setCount(count - 1)}>
          Undo
        </Button>
        <Button variant="destructive" onClick={() => setCount(0)}>
          Remove all
        </Button>
        <IconButton
          aria-pressed={favorite}
          label="Favorite"
          onClick={() => toggle(!favorite)}
        >
          <Star size={18} fill={favorite ? "currentColor" : "none"} />
        </IconButton>
        <span role="status" className="owner-muted">
          {count} added
        </span>
      </div>
      <div className="sample-line">
        <Button variant="primary" loading={saving} onClick={() => save(true)}>
          {saving ? "Saving…" : "Save changes"}
        </Button>
        <Button loading>Loading…</Button>
        <Button disabled>Unavailable</Button>
        <IconButton disabled label="Unavailable favorite">
          <Star size={18} />
        </IconButton>
        <a className="owner-link" href="#demo">
          View demo
        </a>
      </div>
    </Example>
  );
}

function Inputs() {
  const [query, setQuery] = useState("");
  const [role, setRole] = useState("Everyone");
  const [code, setCode] = useState("F7");
  const matches = users.filter(
    (user, i) =>
      user.name.toLowerCase().includes(query.toLowerCase()) &&
      (role === "Everyone" || role === (i < 2 ? "Keepers" : "Players")),
  );
  return (
    <>
      <Example title="Text fields" names="Field">
        <div className="fields">
          <Field
            label="Display name"
            placeholder="Mira Ellis"
            hint="Visible to other players."
          />
          <Field
            label="Password"
            type="password"
            defaultValue="example"
            autoComplete="off"
          />
          <Field
            label="Invite code"
            value={code}
            onChange={(e) => setCode(e.target.value)}
            error={code.length === 6 ? undefined : "Enter six characters."}
          />
          <Field label="Campaign" disabled defaultValue="Blackwater" />
        </div>
      </Example>
      <Example title="Search and filter" names="SearchField · Select">
        <div className="sample-line">
          <SearchField
            label="Search players"
            value={query}
            onChange={setQuery}
          />
          <Select
            aria-label="Role"
            value={role}
            onChange={(e) => setRole(e.target.value)}
          >
            {["Everyone", "Keepers", "Players"].map((r) => (
              <option key={r}>{r}</option>
            ))}
          </Select>
          <span className="owner-muted" role="status">
            {matches.length} of {users.length}
          </span>
        </div>
      </Example>
    </>
  );
}
function Preferences() {
  const [access, setAccess] = useState("Invite only");
  const [permissions, update] = useState([true, false]);
  const [notes, setNotes] = useState("");
  return (
    <>
      <Example title="Preferences" names="Switch · RadioGroup">
        <div className="fields">
          <div>
            <Switch label="Session reminders" defaultChecked />
            <Switch label="Weekly summary" />
            <Switch label="Admin notifications" disabled />
          </div>
          <RadioGroup
            label="Campaign access"
            options={["Invite only", "Anyone with the link"]}
            value={access}
            onChange={setAccess}
          />
        </div>
      </Example>
      <Example title="Permissions" names="Checkbox">
        <div>
          <Checkbox
            label="All permissions"
            checked={permissions.every(Boolean)}
            indeterminate={
              permissions.some(Boolean) && !permissions.every(Boolean)
            }
            onChange={(e) => update(permissions.map(() => e.target.checked))}
          />
          <div style={{ paddingLeft: 28 }}>
            {["Upload files", "Delete files"].map((label, i) => (
              <Checkbox
                key={label}
                label={label}
                checked={permissions[i]}
                onChange={(e) =>
                  update(
                    permissions.map((v, j) => (i === j ? e.target.checked : v)),
                  )
                }
              />
            ))}
          </div>
        </div>
      </Example>
      <Example title="Multiline text" names="Textarea">
        <Textarea
          label="Session notes"
          placeholder="What happened at the table?"
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          maxLength={240}
          hint={notes.length + " / 240 characters"}
        />
      </Example>
      <Example title="Searchable options" names="Combobox · MultiSelect">
        <div className="fields">
          <Combobox
            label="Campaign"
            options={campaigns.map((c) => c.name)}
            placeholder="Find a campaign"
          />
          <MultiSelect
            label="Players"
            options={users.map((u) => u.name)}
            defaultValue={[users[0].name]}
            placeholder="Add players"
          />
        </div>
      </Example>
    </>
  );
}
function Feedback() {
  const [message, notify] = useState("");
  return (
    <>
      <Example
        title="Actions and feedback"
        names="DropdownMenu · Tooltip · Toast"
      >
        <div className="sample-line">
          <DropdownMenu
            label="File actions"
            items={[
              {
                label: "Duplicate",
                onSelect: () => notify("File duplicated."),
              },
              {
                label: "Move to archive",
                onSelect: () => notify("File archived."),
              },
              {
                label: "Delete",
                destructive: true,
                onSelect: () => notify("Sample file deleted."),
              },
            ]}
          />
          <Button onClick={() => notify("Changes saved.")}>Show toast</Button>
          <Tooltip content="Notifications close after six seconds.">
            <IconButton label="Notification help" title={undefined}>
              <Info size={18} />
            </IconButton>
          </Tooltip>
        </div>
        {message && (
          <Toast key={message} onDismiss={() => notify("")}>
            {message}
          </Toast>
        )}
      </Example>
      <Example title="Loading indicators" names="Spinner · Skeleton">
        <div className="sample-line">
          <Spinner label="Loading" />
          <span className="owner-muted">Loading players…</span>
        </div>
        <div className="sample-line">
          <Skeleton circle height={40} />
          <div style={{ display: "grid", gap: 8, flex: 1 }}>
            <Skeleton width="min(180px,85%)" />
            <Skeleton width="min(120px,65%)" height={10} />
          </div>
        </div>
      </Example>
    </>
  );
}
function Choices() {
  const [period, change] = useState("Week");
  const [filter, choose] = useState("All");
  return (
    <Example title="Selection" names="SwitchGroup · CountFilter">
      <div className="sample-line">
        <SwitchGroup
          label="Report period"
          options={["Day", "Week", "Month"]}
          value={period}
          onChange={change}
        />
      </div>
      <div className="sample-line">
        <CountFilter
          label="Account status"
          options={[
            { label: "All", count: 8 },
            { label: "Active", count: 6 },
            { label: "Inactive", count: 2 },
          ]}
          value={filter}
          onChange={choose}
        />
      </div>
    </Example>
  );
}
function OverlayExample({
  alert,
  dismissible,
}: {
  alert: boolean;
  dismissible: boolean;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  const label = alert ? "alert" : "dialog";
  return (
    <>
      <Button onClick={() => ref.current?.showModal()}>
        {dismissible ? "Open " : "Required "}
        {label}
      </Button>
      {alert ? (
        <Alert
          ref={ref}
          title="Invitation expired"
          dismissible={dismissible}
          action="Got it"
        >
          This invite is over seven days old. Ask the campaign owner for a new
          link.
        </Alert>
      ) : (
        <Dialog ref={ref} title="Edit player" dismissible={dismissible}>
          <form method="dialog">
            <Field label="Display name" defaultValue="Mira Ellis" />
            <div className="owner-actions">
              <Button variant="primary" type="submit">
                Done
              </Button>
              <Button type="submit" value="cancel" formNoValidate>
                Cancel
              </Button>
            </div>
          </form>
        </Dialog>
      )}
    </>
  );
}
function Overlays() {
  return (
    <Example title="Menus and overlays" names="Popover · Dialog · Alert">
      <div className="sample-line">
        <Popover
          label="View options"
          menu
          trigger={
            <>
              View options
              <ChevronDown size={16} />
            </>
          }
        >
          <a className="owner-link" href="#records">
            Accounts
          </a>
          <a className="owner-link" href="#events">
            Security history
          </a>
        </Popover>
        <OverlayExample alert={false} dismissible />
        <OverlayExample alert dismissible />
      </div>
      <div className="sample-line">
        <OverlayExample alert={false} dismissible={false} />
        <OverlayExample alert dismissible={false} />
        <span className="owner-muted">Requires an explicit response.</span>
      </div>
    </Example>
  );
}
function Paging() {
  const [page, setPage] = useState(0);
  return (
    <Example title="Navigation" names="Tabs · Pagination">
      <Tabs
        label="Example views"
        items={{
          Components: "Browse individual controls and their states.",
          Demo: "See the controls together in a dashboard.",
        }}
      />
      <Pagination
        label="Example pages"
        pages={5}
        current={page}
        onChange={setPage}
      />
    </Example>
  );
}
function Chart() {
  const [selected, setSelected] = useState<Bucket>();
  return (
    <Example title="Activity" names="ActivityChart">
      <ActivityChart
        series={seriesHistory.slice(-7)}
        selected={selected}
        choose={setSelected}
      />
      <p className="owner-muted" role="status">
        {selected
          ? selected.rolls + " rolls"
          : "Select a day to inspect its total."}
      </p>
    </Example>
  );
}
export function Catalog() {
  return (
    <div className="catalog">
      <Actions />
      <Inputs />
      <Preferences />
      <Choices />
      <Overlays />
      <Feedback />
      <Paging />
      <Example title="Copy a link" names="CopyLink" plain>
        <CopyLink href="https://example.com/" />
      </Example>
      <Example title="Status indicators" names="Status">
        <div className="sample-line">
          <Status tone="live">Active</Status>
          <Status tone="quiet">Pending</Status>
          <Status tone="bad">Failed</Status>
          <Status tone="off">Expired</Status>
        </div>
      </Example>
      <Example title="Messages" names="Notice" plain>
        <Notice>Invite links expire after seven days.</Notice>
        <Notice error>Invite expired. Request a new link.</Notice>
      </Example>
      <Example title="Identity" names="Person · CampaignName · LastPlay">
        <div className="sample-line">
          <Person user={users[0]} />
          <CampaignName table={campaigns[0]} />
          <LastPlay today={today} time={today - day} />
        </div>
      </Example>
      <Example title="Summary" names="Fact · Panel · Breakdown" plain>
        <Panel title="Campaigns">
          <Fact
            value={3}
            label="Campaigns"
            detail="2 in progress"
            href="#records"
          />
          <Breakdown
            data={[
              ["Keepers", 2],
              ["Players", 6],
            ]}
          />
        </Panel>
      </Example>
      <Example title="Distribution" names="Meter · Share">
        <Meter
          segments={campaigns.map((c, i) => ({
            label: c.name,
            amount: [60, 25, 15][i],
            color: i,
            href: "#records",
          }))}
        />
        <Share color={0} percent={60} />
      </Example>
      <Chart />
      <Example title="Player list" names="PlayerList">
        <Players />
      </Example>
      <Example title="Data table" names="Records" plain>
        <Directory />
      </Example>
      <Example title="Event details" names="EventRow" plain>
        <div className="owner-security owner-records">
          <EventRow
            time="2026-12-24T15:26:30Z"
            icon={LogIn}
            label="Sign in"
            actor="Mira Ellis"
            success
          >
            Browser session · UTC
          </EventRow>
        </div>
      </Example>
      <Example title="Sign-in form" names="LoginCard" plain>
        <LoginExample />
      </Example>
    </div>
  );
}
