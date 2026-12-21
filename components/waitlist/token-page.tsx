import Link from "next/link";

type Copy = { title: string; body: string; button: string };

const RESULTS: Record<string, { title: string; body: string }> = {
  invalid: { title: "That link didn’t work.", body: "It may have expired or already been used. You can join again from the waitlist page." },
  error: { title: "Something went wrong.", body: "Please try the link from your email again in a few minutes." },
  closed: { title: "The waitlist isn’t open.", body: "Nothing was changed." }
};

/** Shared by the confirm and remove pages. Opening the link changes nothing; pressing the button does. */
export function TokenPage({ action, token, status, copy, done }: { action: string; token?: string; status?: string; copy: Copy; done: { title: string; body: string } }) {
  const result = status === "done" ? done : status ? (RESULTS[status] ?? RESULTS.error) : null;
  return (
    <div className="wrap max-w-[720px] pb-32 pt-16 md:pt-28">
      {result ? (
        <div role="status">
          <h1 className="heading text-white">{result.title}</h1>
          <p className="lede mt-5">{result.body}</p>
          <Link href="/" className="btn btn-secondary mt-8">
            Back to DayBoard
          </Link>
        </div>
      ) : token ? (
        <>
          <h1 className="heading text-white">{copy.title}</h1>
          <p className="lede mt-5">{copy.body}</p>
          <form method="post" action={action} className="mt-8">
            <input type="hidden" name="token" value={token} />
            <button type="submit" className="btn btn-primary">
              {copy.button}
            </button>
          </form>
        </>
      ) : (
        <>
          <h1 className="heading text-white">{RESULTS.invalid!.title}</h1>
          <p className="lede mt-5">{RESULTS.invalid!.body}</p>
        </>
      )}
    </div>
  );
}
