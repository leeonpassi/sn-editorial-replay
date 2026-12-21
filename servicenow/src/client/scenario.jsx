import React from "react";
import sample from "./sample.json";
export const title = "Editorial Replay",
  role = "Briefing editor",
  question =
    "Which three stories should lead the daily brief without burying a required advisory?",
  icon = "M4 3h13v17H4z M17 8h4v10q0 2-2 2h-2 M8 8h5 M8 12h5 M8 16h3",
  endpoint = "/api/x_snc_lp_replay/decisions/run";
export const examples = [
  ["Buried advisory", sample],
  [
    "Too many required",
    { ...sample, items: sample.items.map((r) => ({ ...r, mandatory: true })) },
  ],
  [
    "Lower relevance",
    {
      ...sample,
      items: [...sample.items.slice(1), sample.items[0]],
      order: ["welcome", "cmdb", "flow", "patch"],
    },
  ],
  [
    "Invalid ranking",
    { ...sample, order: ["flow", "flow", "welcome", "patch"] },
  ],
];
export function Workspace({ input, result, select }) {
  const e = result.evidence;
  const item = (id) => input.items.find((r) => r.id === id);
  function move(i, j) {
    const order = [...e.proposed];
    [order[i], order[j]] = [order[j], order[i]];
    select({ ...input, order });
  }
  return (
    <>
      <h2>Proposed running order</h2>
      <p>
        Move stories up or down. Required stories take the first slots in
        original source order.
      </p>
      {e.mode === "fallback" && (
        <p className="warn">
          Invalid ranking. Showing the original order instead.
        </p>
      )}
      {e.proposed.map((id, i) => (
        <div key={id} className="row">
          <div className="line">
            <b className="rank">{i + 1}</b>
            <strong>{item(id).title}</strong>
            {[-1, 1].map((step) => (
              <button
                className="mini"
                key={step}
                aria-label={
                  "Move " + item(id).title + (step < 0 ? " up" : " down")
                }
                disabled={!e.proposed[i + step]}
                onClick={() => move(i, i + step)}
              >
                {step < 0 ? "↑" : "↓"}
              </button>
            ))}
          </div>
          <div className="line">
            {["mandatory", "relevant"].map((field) => (
              <label
                key={field}
                style={{ display: "block", flex: "none", minWidth: 0 }}
              >
                <input
                  style={{ minWidth: 0, accentColor: "#006d66" }}
                  type="checkbox"
                  checked={item(id)[field]}
                  onChange={() =>
                    select({
                      ...input,
                      items: input.items.map((row) =>
                        row.id === id ? { ...row, [field]: !row[field] } : row,
                      ),
                    })
                  }
                />{" "}
                {field === "mandatory" ? "Required" : "Relevant"}
              </label>
            ))}
          </div>
        </div>
      ))}
      <div className="block">
        <small>Final shortlist</small>
        {e.selected.map((id, i) => (
          <p key={id}>
            {i + 1}. {item(id).title}
          </p>
        ))}
      </div>
    </>
  );
}
export function explain(input, { eligible, evidence: e }) {
  const full = e.pinned.length > 3;
  const dropped = e.displaced.map(
    (id) => input.items.find((v) => v.id === id).title,
  );
  return [
    eligible
      ? "Ready for editorial review"
      : full
        ? "Too many required stories"
        : "Relevance dropped",
    full
      ? "Only three slots are available. Some required stories would be left out."
      : (e.mode === "fallback"
          ? "The proposed ranking was invalid. Original order used. "
          : "") +
        (dropped.length
          ? "Out of the original top three: " + dropped.join(", ") + "."
          : "The original top stories stay on the list."),
    full
      ? "Escalate the space conflict to the editor. Do not remove a requirement just to fit."
      : !eligible
        ? "Move a relevant story above a less relevant one."
        : e.mode === "fallback"
          ? "Correct the duplicate or missing IDs before relying on the ranking."
          : "Check the shortlist and required placement before sending it to the editor. Nothing has been published.",
    [
      ["Required stories", e.pinned.length],
      ["Original relevance", Math.round(100 * e.baselinePrecision) + "%"],
      ["Final relevance", Math.round(100 * e.precision) + "%"],
    ],
  ];
}
