// Receives brand assessment applications.
// Set WEBHOOK_URL in Vercel (Project > Settings > Environment Variables)
// to forward each submission to Zapier, Make, n8n, HubSpot, Google Sheets, etc.
// Submissions are also written to the Vercel function logs as a backup.

const VALID_TIERS = new Set(["strong", "possible", "none"]);

// Server-side copy of the routing rules, so the saved tier can't be faked.
function route(q5, q6, q9) {
  const has = (v, list) => list.includes(v);
  if (has(q5, ["D", "E"]) || q6 === "D" || has(q9, ["A", "E"])) return "none";
  if (has(q5, ["A", "B", "C"]) && has(q6, ["A", "B", "C"]) && has(q9, ["C", "D"])) return "strong";
  return "possible";
}

module.exports = async (req, res) => {
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return res.status(405).json({ ok: false, error: "Method not allowed" });
  }

  let body = req.body;
  if (typeof body === "string") {
    try { body = JSON.parse(body); } catch { body = {}; }
  }
  body = body || {};

  if (!body.email || !body.full_name) {
    return res.status(400).json({ ok: false, error: "Missing name or email" });
  }

  const tier = route(body.role, body.book_stage, body.investment_range);
  const record = {
    ...body,
    tier,
    tier_label: { strong: "Strong fit", possible: "Possible fit", none: "Not a fit" }[tier],
    received_at: new Date().toISOString()
  };
  if (!VALID_TIERS.has(record.tier)) record.tier = "possible";

  console.log("BRAND_ASSESSMENT_SUBMISSION", JSON.stringify(record));

  const webhook = process.env.WEBHOOK_URL;
  if (webhook) {
    try {
      const r = await fetch(webhook, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(record)
      });
      if (!r.ok) console.error("Webhook responded", r.status);
    } catch (err) {
      console.error("Webhook failed", err && err.message);
    }
  }

  return res.status(200).json({ ok: true, tier });
};
