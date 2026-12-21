import { THIRD_PARTIES } from "@/lib/third-parties";

/** Links to each outside service's own terms and privacy policy. Used on the Privacy Policy and Terms pages. */
export function ThirdPartyLinks() {
  return (
    <ul>
      {THIRD_PARTIES.map((t) => (
        <li key={t.name}>
          <strong>{t.name}</strong>: {t.use}.{" "}
          {t.terms && (
            <>
              <a href={t.terms} rel="noopener">
                Terms
              </a>
              {" · "}
            </>
          )}
          <a href={t.privacy} rel="noopener">
            Privacy policy
          </a>
        </li>
      ))}
    </ul>
  );
}
