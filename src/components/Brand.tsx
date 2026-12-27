/** The same mark and wordmark as the top bar of the PaperRead app. */
export function Brand() {
  return (
    <a className="app-brand" href="#top">
      <img src={`${import.meta.env.BASE_URL}paperread/mark.png`} alt="" width="28" height="28" />
      <span>
        Paper<b>Read</b>
      </span>
    </a>
  );
}
