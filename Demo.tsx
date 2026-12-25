import { useState, useRef } from "react";
import { ChartNoAxesColumn, Star, LogIn, Plus, UsersRound } from "lucide-react";
import {
  CountFilter,
  CopyLink,
  PlayerList,
  Share,
  LoginCard,
  ActivityChart,
  Breakdown,
  Button,
  CampaignName,
  Dialog,
  EventRow,
  Fact,
  Field,
  IconButton,
  LastPlay,
  Meter,
  Notice,
  Panel,
  Person,
  Records,
  Status,
  SwitchGroup,
} from "./components";

import { day, today, campaigns, users, seriesHistory } from "./samples";
export function Players() {
  return (
    <PlayerList
      players={users}
      title={
        <>
          <UsersRound size={19} />
          Players
        </>
      }
      render={(user) => (
        <a href="#records" key={user.name} className="owner-contact">
          <Person user={user} detail={user.table.name} />
          <span>{user.rolls} rolls</span>
        </a>
      )}
    />
  );
}
function Activity() {
  const [range, setRange] = useState("14 days");
  const [date, select] = useState<number>();

  const series = seriesHistory.slice(-parseInt(range));
  const selected = series.find((b) => b.date === date);
  return (
    <section className="owner-activity">
      <div className="owner-chart-area">
        <div className="owner-section-title">
          <h2>
            <ChartNoAxesColumn size={20} />
            Play activity
          </h2>
          <SwitchGroup
            label="Play history"
            options={["7 days", "14 days", "30 days"]}
            value={range}
            onChange={(v) => {
              setRange(v);
              select(undefined);
            }}
          />
        </div>
        <div className="owner-chart-summary" aria-live="polite">
          <strong>
            {selected?.rolls ?? series.reduce((n, b) => n + b.rolls, 0)} rolls
          </strong>
          <span>
            {selected
              ? new Date(selected.date).toUTCString().slice(5, 11) +
                " · " +
                selected.people +
                " people"
              : range + " · 3 campaigns"}
          </span>
        </div>
        <ActivityChart
          series={series}
          selected={selected}
          choose={(b) => select(b?.date)}
        />
        <div className="owner-chart-caption">
          {selected ? (
            <Button variant="text" onClick={() => select(undefined)}>
              Clear selection
            </Button>
          ) : (
            "Select a bar for daily totals."
          )}
        </div>
      </div>
      <Players />
    </section>
  );
}
export function Directory() {
  return (
    <div>
      <Records
        title="Accounts"
        data={users}
        pageSize={4}
        identify={(u) => u.username}
        describe={(u) => u.name}
        search={(u) => u.name + " " + u.table.name}
        searchLabel="Search accounts"
        filters={{ Active: (u) => u.active, Inactive: (u) => !u.active }}
        initialSort="Rolls"
        columns={[
          {
            label: "Player",
            render: (u) => <Person user={u} />,
            sort: (u) => u.name,
          },
          {
            label: "Campaign",
            render: (u) => <CampaignName table={u.table} />,
            sort: (u) => u.table.name,
            secondary: true,
          },
          {
            label: "Status",
            render: (u) => (
              <Status tone={u.active ? "live" : "off"}>
                {u.active ? "Active" : "Inactive"}
              </Status>
            ),
          },
          {
            label: "Rolls",
            numeric: true,
            render: (u) => u.rolls,
            sort: (u) => u.rolls,
          },
        ]}
        detail={(u) => (
          <div className="owner-detail">
            <Breakdown
              data={[
                ["Campaign", u.table.name],
                [
                  "Roll share",
                  <Share
                    color={u.table.color}
                    percent={Math.round((u.rolls / 359) * 100)}
                  />,
                ],
                ["Last play", <LastPlay time={today - day} today={today} />],
              ]}
            />
            <div className="owner-history">
              <a href="#events" className="owner-link">
                Security history
              </a>
              <small>@{u.username}</small>
            </div>
          </div>
        )}
        exportHeaders={["Player", "Campaign", "Active", "Rolls"]}
        exportRow={(u) => [u.name, u.table.name, String(u.active), u.rolls]}
        empty="No accounts yet."
      />
    </div>
  );
}
function Buttons() {
  const [last, setLast] = useState("");
  return (
    <Panel title="Buttons">
      <div className="button-examples">
        {(["primary", "secondary", "destructive", "text", "icon"] as const).map(
          (variant) => {
            const name = variant[0].toUpperCase() + variant.slice(1);
            return (
              <div key={variant}>
                <h3>{name}</h3>
                {[false, true].map((disabled) =>
                  variant === "icon" ? (
                    <IconButton
                      key={String(disabled)}
                      label={disabled ? "Disabled favorite" : "Favorite"}
                      disabled={disabled}
                      onClick={() => setLast(name)}
                    >
                      <Star size={18} />
                    </IconButton>
                  ) : (
                    <Button
                      key={String(disabled)}
                      variant={variant}
                      disabled={disabled}
                      onClick={() => setLast(name)}
                    >
                      {disabled
                        ? "Disabled"
                        : {
                            primary: "Sign in",
                            secondary: "Download CSV",
                            destructive: "Delete",

                            text: "Clear filters",
                          }[variant]}
                    </Button>
                  ),
                )}
              </div>
            );
          },
        )}
      </div>
      <p role="status" className="owner-muted">
        {last
          ? last + " button pressed."
          : "Try each variant. Each includes a disabled example."}
      </p>
    </Panel>
  );
}
function Controls() {
  const dialog = useRef<HTMLDialogElement>(null);
  const [message, notify] = useState("Invite links expire after seven days.");
  const [state, change] = useState("Empty");
  const [name, rename] = useState("");

  return (
    <>
      <p className="component-name" id="controls">
        Button · IconButton
      </p>
      <Buttons />
      <p className="component-name">Field · Dialog</p>
      <Panel title="Fields and actions">
        <div className="fields">
          <Field
            label="Display name"
            value={name}
            onChange={(e) => rename(e.target.value)}
            placeholder="Mira Ellis"
            hint="Shown to other players."
          />
          <Field
            label="Password"
            type="password"
            autoComplete="off"
            placeholder="Sample only"
          />
          <Field
            label="Invite code"
            defaultValue="F7"
            error="Enter all six characters."
          />
        </div>
        <div className="owner-actions">
          <Button variant="primary" onClick={() => dialog.current?.showModal()}>
            <Plus size={16} />
            Invite player
          </Button>
          <Button
            onClick={() => {
              rename("");
              notify("Display name cleared.");
            }}
          >
            Reset name
          </Button>
          <Button disabled>Save changes</Button>
          <a className="owner-link" href="#events">
            Security history
          </a>
        </div>
        <Dialog ref={dialog} title="Invite player">
          <form
            method="dialog"
            onSubmit={() => notify("Sample invite created. No email was sent.")}
          >
            <Field
              label="Email address"
              type="email"
              required
              placeholder="player@example.com"
            />
            <div className="owner-actions">
              <Button variant="primary" type="submit">
                Create invite
              </Button>
              <Button onClick={() => dialog.current?.close()}>Cancel</Button>
            </div>
          </form>
        </Dialog>
      </Panel>
      <p className="component-name">CopyLink</p>
      <CopyLink href="https://example.com/" />
      <p className="component-name">Notice · Informational message</p>
      <Notice>{message}</Notice>
      <p className="component-name">
        Status · SwitchGroup · Empty, loading and alert states
      </p>
      <Panel title="Status and feedback">
        <div className="owner-actions">
          <Status tone="live">Active</Status>
          <Status tone="quiet">Pending</Status>
          <Status tone="bad">Failed</Status>
          <Status tone="off">Expired</Status>
        </div>
        <div className="owner-actions">
          <SwitchGroup
            label="Preview state"
            options={["Empty", "Loading", "Error"]}
            value={state}
            onChange={change}
          />
        </div>
        {state === "Error" ? (
          <Notice error>
            Couldn’t load invites.
            <Button variant="text" onClick={() => change("Empty")}>
              Retry
            </Button>
          </Notice>
        ) : (
          <div
            role="status"
            className={state === "Empty" ? "owner-empty" : "owner-loading"}
          >
            {state === "Empty"
              ? "No pending invitations."
              : "Loading invitations…"}
          </div>
        )}
      </Panel>
    </>
  );
}
function Events() {
  const [filter, setFilter] = useState("All");
  const [date, setDate] = useState("2026-12-24");
  const available = date <= "2026-12-24";
  return (
    <section className="owner-security owner-records">
      <div className="owner-tools">
        <h2>Security history</h2>
      </div>
      <CountFilter
        label="Filter security events"
        options={[
          { label: "All", count: available ? 2 : 0 },
          { label: "Succeeded", count: available ? 1 : 0 },
          { label: "Failed", count: available ? 1 : 0, alert: available },
          { label: "Sign outs", count: 0 },
        ]}
        value={filter}
        onChange={setFilter}
      />
      <div className="security-range">
        <label>
          Since{" "}
          <input
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
          />
        </label>
      </div>
      {!available || filter === "Sign outs" ? (
        <div className="owner-empty" role="status">
          No matching events.
        </div>
      ) : (
        <>
          <h3 className="security-day">December 24, 2026</h3>
          {[true, false].map((success, i) =>
            filter === "All" ||
            filter === (success ? "Succeeded" : "Failed") ? (
              <EventRow
                key={i}
                icon={LogIn}
                label="Sign in"
                actor={users[i].name}
                success={success}
                reason={success ? undefined : "Incorrect password"}
                time={"2026-12-24T1" + (5 - i) + ":26:30Z"}
              >
                <div className="security-meta">
                  Event #{42 - i} · Browser session · UTC
                </div>
              </EventRow>
            ) : null,
          )}
        </>
      )}
    </section>
  );
}
export function LoginExample() {
  const [done, submit] = useState(false);
  return (
    <LoginCard
      title="Owner sign-in"
      description="Use the sample values to try this form."
      onSubmit={(e) => {
        e.preventDefault();
        submit(true);
      }}
      autoComplete="off"
    >
      <Field label="Username" defaultValue="mira" required />
      <Field
        label="Password"
        type="password"
        defaultValue="sample"
        required
        autoComplete="off"
      />
      {done && <Notice>Demo complete. Nothing was sent.</Notice>}
      <Button variant="primary" type="submit">
        Sign in
      </Button>
    </LoginCard>
  );
}
export function Demo() {
  return (
    <div className="owner-view">
      <p className="component-name">Fact · Summary metrics</p>
      <div className="owner-facts">
        <Fact
          label="Campaigns"
          value="3"
          detail="2 in progress"
          href="#records"
        />
        <Fact label="Accounts" value="8" detail="6 active" href="#records" />
        <Fact
          label="Invites claimed"
          value={
            <>
              6<em>/8</em>
            </>
          }
          detail="75% claimed"
          href="#controls"
        />
        <Fact
          label="Events"
          value="2"
          detail="1 failed sign-in"
          href="#events"
        />
      </div>
      <p className="component-name">ActivityChart · SwitchGroup · PlayerList</p>
      <Activity />
      <Controls />
      <p className="component-name">Meter · Segmented storage bar</p>
      <Panel title="Storage by campaign (MB)">
        <Meter
          segments={campaigns.map((c, i) => ({
            label: c.name,
            color: i,
            amount: [482, 301, 156][i],
            href: "#records",
          }))}
        />
      </Panel>
      <p className="component-name" id="records">
        Records · SearchField · Select · Pagination
      </p>
      <Directory />
      <p className="component-name" id="events">
        CountFilter · EventRow
      </p>
      <Events />
      <p className="component-name">LoginCard</p>
      <LoginExample />
    </div>
  );
}
