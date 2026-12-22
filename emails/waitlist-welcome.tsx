import { Body, Button, Container, Head, Hr, Html, Img, Link, Preview, Section, Text } from "@react-email/components";

/**
 * "You're on the DayBoard iOS waitlist!" — sent once, right after someone joins.
 * Table-based output from React Email keeps it readable in Gmail, Apple Mail and Outlook.
 * Light by default; clients that support it switch to the dark version.
 */
export type WaitlistWelcomeProps = {
  siteUrl: string;
  appUrl: string;
  unsubscribeUrl: string;
  /** Optional first name, already validated. */
  name?: string;
  /** "yes": they asked for a TestFlight invite. "no": they only want to hear at launch. */
  beta?: "yes" | "no";
};

export const WELCOME_SUBJECT = "You're on the DayBoard iOS waitlist!";
/** What happens next, in the order it happens, for their choice. */
export const nextSteps = (beta: "yes" | "no" = "yes") =>
  beta === "yes"
    ? [
        "When the TestFlight beta opens, we\u2019ll email you an invitation to try it.",
        "When DayBoard arrives on the App Store, we\u2019ll email you once more."
      ]
    : ["When DayBoard arrives on the App Store, we\u2019ll email you once. That\u2019s the only email you\u2019ll get from us."];

const preview = (beta: "yes" | "no" = "yes") =>
  beta === "yes" ? "We'll email you when the TestFlight beta opens, and again at launch." : "We'll email you once, when DayBoard is on the App Store.";

const font = "-apple-system, BlinkMacSystemFont, 'Segoe UI', Helvetica, Arial, sans-serif";
const ink = "#0a0a0a";
const body = "#52525b";
const faint = "#71717a";
const line = "#e4e4e7";

const darkCss = `
  :root { color-scheme: light dark; supported-color-schemes: light dark; }
  @media (prefers-color-scheme: dark) {
    .bg { background-color: #000000 !important; }
    .card { background-color: #0d0d0f !important; border-color: #26262a !important; }
    .t { color: #f5f5f7 !important; }
    .m { color: #a1a1a6 !important; }
    .hr { border-color: #26262a !important; }
    .btn { background-color: #ffffff !important; color: #000000 !important; }
  }
  @media (max-width: 600px) {
    .card { padding: 32px 24px !important; }
    .h1 { font-size: 28px !important; }
  }
`;

const p = { margin: "16px 0 0", fontSize: "16px", lineHeight: "1.6", color: body, fontFamily: font };

export function WaitlistWelcome({ siteUrl, appUrl, unsubscribeUrl, name, beta = "yes" }: WaitlistWelcomeProps) {
  const appHost = appUrl.replace(/^https?:\/\//, "").replace(/\/$/, "");
  return (
    <Html lang="en" dir="ltr">
      <Head>
        <meta name="color-scheme" content="light dark" />
        <meta name="supported-color-schemes" content="light dark" />
        <style>{darkCss}</style>
      </Head>
      <Preview>{preview(beta)}</Preview>
      <Body className="bg" style={{ margin: 0, padding: 0, backgroundColor: "#f4f4f5", fontFamily: font }}>
        {/* Full-width background table: the body's own colour isn't reliable across clients or in dark mode. */}
        <table role="presentation" width="100%" cellPadding={0} cellSpacing={0} border={0} className="bg" style={{ backgroundColor: "#f4f4f5" }}>
          <tbody>
            <tr>
              <td align="center">
        <Container style={{ maxWidth: "560px", width: "100%", padding: "40px 16px" }}>
          <Section style={{ padding: "0 4px 20px" }}>
            <table role="presentation" cellPadding={0} cellSpacing={0} border={0}>
              <tbody>
                <tr>
                  <td style={{ verticalAlign: "middle" }}>
                    <Img
                      src={`${siteUrl}/email/dayboard-logo.png`}
                      width="36"
                      height="36"
                      alt="DayBoard"
                      style={{ display: "block", borderRadius: "9px", border: `1px solid ${line}` }}
                    />
                  </td>
                  <td className="t" style={{ verticalAlign: "middle", paddingLeft: "10px", fontSize: "17px", fontWeight: 600, color: ink, fontFamily: font }}>
                    DayBoard
                  </td>
                </tr>
              </tbody>
            </table>
          </Section>

          <Section
            className="card"
            style={{ backgroundColor: "#ffffff", border: `1px solid ${line}`, borderRadius: "20px", padding: "44px 40px" }}
          >
            <Text
              className="h1 t"
              role="heading"
              aria-level={1}
              style={{ margin: 0, fontSize: "32px", lineHeight: "1.1", fontWeight: 600, letterSpacing: "-0.8px", color: ink, fontFamily: font }}
            >
              {name ? `You\u2019re on the list, ${name}.` : "You\u2019re on the list."}
            </Text>
            <Text className="m" style={{ ...p, marginTop: "18px" }}>
              Thanks for joining the waitlist for DayBoard on iPhone. Your spot is saved. There&rsquo;s nothing else you need to do.
            </Text>
            <Text className="m" style={p}>
              DayBoard is a student planner that keeps classes, assignments, exams, tasks and habits in one place, so you always know what&rsquo;s next.
            </Text>

            <Hr className="hr" style={{ borderColor: line, margin: "28px 0 22px" }} />
            <Text
              className="t"
              style={{ margin: "0 0 10px", fontSize: "13px", fontWeight: 600, letterSpacing: "0.4px", textTransform: "uppercase", color: ink, fontFamily: font }}
            >
              What happens next
            </Text>
            <table role="presentation" cellPadding={0} cellSpacing={0} border={0}>
              <tbody>
                {nextSteps(beta).map((s, i) => (
                  <tr key={s}>
                    <td className="t" valign="top" style={{ width: "26px", fontSize: "15px", lineHeight: "1.6", color: ink, fontFamily: font }}>
                      {i + 1}.
                    </td>
                    <td className="m" style={{ fontSize: "15px", lineHeight: "1.6", color: body, paddingBottom: "8px", fontFamily: font }}>
                      {s}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            <Text className="m" style={{ ...p, fontSize: "15px", marginTop: "6px" }}>
              {beta === "yes" ? <>That&rsquo;s all we&rsquo;ll send: no newsletters, no promotions.</> : <>No newsletters, no promotions.</>}
            </Text>

            <Text className="m" style={{ ...p, marginTop: "28px" }}>
              Until then, DayBoard already works on the web and on Android.
            </Text>
            <Button
              className="btn"
              href={siteUrl}
              style={{
                marginTop: "20px",
                backgroundColor: ink,
                color: "#ffffff",
                borderRadius: "999px",
                padding: "14px 26px",
                fontSize: "15px",
                fontWeight: 600,
                textDecoration: "none",
                fontFamily: font
              }}
            >
              Explore DayBoard
            </Button>
            <Text className="m" style={{ ...p, fontSize: "14px", marginTop: "14px", color: faint }}>
              Or open the web app at{" "}
              <Link className="t" href={appUrl} style={{ color: ink, textDecoration: "underline" }}>
                {appHost}
              </Link>
            </Text>

            <Text className="m" style={{ ...p, marginTop: "32px" }}>
              Thanks for being early,
              <br />
              <span className="t" style={{ color: ink }}>
                DayBoard
              </span>
            </Text>
          </Section>

          <Section style={{ padding: "24px 8px 0" }}>
            <Text style={{ margin: 0, fontSize: "12.5px", lineHeight: "1.7", color: faint, fontFamily: font }}>
              You&rsquo;re receiving this because you joined the DayBoard iOS waitlist at {siteUrl.replace(/^https?:\/\//, "")}.
              <br />
              <Link href={unsubscribeUrl} style={{ color: faint, textDecoration: "underline" }}>
                Unsubscribe
              </Link>
              {" \u00b7 "}
              <Link href={`${siteUrl}/privacy`} style={{ color: faint, textDecoration: "underline" }}>
                Privacy Policy
              </Link>
              <br />
              DayBoard is a product of Arvylin.
            </Text>
          </Section>
        </Container>
              </td>
            </tr>
          </tbody>
        </table>
      </Body>
    </Html>
  );
}

WaitlistWelcome.PreviewProps = {
  siteUrl: "https://getdayboard.app",
  appUrl: "https://dayboard.dev",
  unsubscribeUrl: "https://getdayboard.app/waitlist/unsubscribe?e=example&t=example"
} satisfies WaitlistWelcomeProps;

export default WaitlistWelcome;

/** Plain-text twin, for clients and filters that read text only. */
export function waitlistWelcomeText({ siteUrl, appUrl, unsubscribeUrl, name, beta = "yes" }: WaitlistWelcomeProps) {
  return [
    name ? `You're on the list, ${name}.` : "You're on the list.",
    "",
    "Thanks for joining the waitlist for DayBoard on iPhone. Your spot is saved. There's nothing else you need to do.",
    "",
    "DayBoard is a student planner that keeps classes, assignments, exams, tasks and habits in one place, so you always know what's next.",
    "",
    "WHAT HAPPENS NEXT",
    ...nextSteps(beta).map((t, i) => `${i + 1}. ${t.replace(/\u2019/g, "'")}`),
    beta === "yes" ? "That's all we'll send: no newsletters, no promotions." : "No newsletters, no promotions.",
    "",
    "Until then, DayBoard already works on the web and on Android.",
    `Explore DayBoard: ${siteUrl}`,
    `Open the web app: ${appUrl}`,
    "",
    "Thanks for being early,",
    "DayBoard",
    "",
    "---",
    `You're receiving this because you joined the DayBoard iOS waitlist at ${siteUrl.replace(/^https?:\/\//, "")}.`,
    `Unsubscribe: ${unsubscribeUrl}`,
    `Privacy Policy: ${siteUrl}/privacy`,
    "DayBoard is a product of Arvylin."
  ].join("\n");
}
