export default function NuansaDiagram() {
  return (
    <svg
      role="img"
      aria-label="Nuansa imports nightly invoices from the sales ERP and syncs school PCs read-only through Sonar. A shared warehouse supplies leadership’s Studio dashboard. A separate Telegram reporting path tracks submissions only and supplies no sales figures."
      viewBox="0 0 380 274"
      width="100%"
      style={{ display: "block" }}
      fill="none"
      stroke="var(--accent)"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {/* Two solid data paths and an independent submission status path. */}
      <path d="M110 26H120C144 26 133 68 157 68H161M110 117H120C144 117 133 89 157 89H161M233 79H267" />
      <path d="m156 64 5 4-5 4m0 13 5 4-5 4m106-18 5 4-5 4" />
      <path d="M110 211H183M209 211H298Q319 211 319 190V163" strokeDasharray="3 5" />
      <path d="m315 168 4-5 4 5" />
      <circle cx="196" cy="211" r="11" fill="var(--paper)" />
      <path d="m191 211 3 3 7-7" />

      <g stroke="var(--mountain)" fill="var(--paper)">
        {/* Invoice, school terminal and Telegram. */}
        <path d="M73 12H97V43H73Z" fill="var(--foam)" />
        <path d="M68 8H91V39L87 36 83 39 79 36 75 39 71 36 68 39Z" />
        <path d="M73 15H81M73 21H86M73 26H86" />
        <rect x="63" y="100" width="36" height="27" rx="3" />
        <rect x="67" y="104" width="28" height="17" rx="1" fill="var(--foam)" />
        <path d="M77 127V132H85V127M71 132H91M71 109l4 3-4 3m8 0h6" />
        <path d="M61 211 98 195 91 227 79 218 73 223 71 215Z" />
        <path d="M71 215 90 202 76 216 73 223Z" fill="var(--foam)" />
        <path d="m76 216 3 2" />

        {/* Stacked records. */}
        <path d="M170 59V98A26 9 0 0 0 222 98V59" fill="var(--foam)" />
        <ellipse cx="196" cy="59" rx="26" ry="9" />
        <path d="M170 72a26 9 0 0 0 52 0M170 85a26 9 0 0 0 52 0" />
        <path d="M176 70v2m4-1v3m-4 9v2m4-1v3m-4 9v2m4-1v3" stroke="var(--accent)" />

        {/* Studio reporting view. */}
        <rect x="276" y="49" width="86" height="60" rx="5" />
        <path d="M276 61H362M282 55h1m4 0h1m4 0h1" />
        <path d="M284 99H354M284 90l15-9 11 4 15-13 12 4 13-8" stroke="var(--accent)" />
        <path d="M284 90l15-9 11 4 15-13 12 4 13-8v30H284Z" fill="var(--accent)" fillOpacity=".1" stroke="none" />
        <circle cx="350" cy="68" r="4.5" fill="var(--sunset)" stroke="none" />
      </g>

      <g stroke="none" textAnchor="middle" fontSize="17" fontWeight="650" fill="var(--ink)">
        <text x="81" y="62">Sales ERP</text>
        <text x="81" y="152">School PCs</text>
        <text x="81" y="246">Telegram</text>
        <text x="196" y="134">Warehouse</text>
        <text x="319" y="134">Studio</text>
        <g fontSize="14.5" fontWeight="450" fill="var(--ink-soft)">
          <text x="81" y="80">Nightly invoices</text>
          <text x="81" y="170">Sonar · read-only sync</text>
          <text x="81" y="264">Submissions only</text>
          <text x="319" y="152">Dashboard</text>
        </g>
      </g>
    </svg>
  );
}
