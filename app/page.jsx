
export default function Home() {
  return (
    <main style={{padding: '40px', maxWidth: '1200px', margin: 'auto'}}>
      <h1 style={{fontSize: '36px', marginBottom: '20px'}}>Property Management Portfolio</h1>
      <p style={{opacity: 0.7, marginBottom: '40px'}}>
        Select Class A multifamily assets managed across major U.S. markets.
      </p>

      <section>
        <h2>Currently Managing — Ponte Gadea</h2>
        <ul>
          <li>Veneto Las Olas — 259 Units — Fort Lauderdale, FL</li>
          <li>727 West Madison — 492 Units — Chicago, IL</li>
          <li>Kiara — 461 Units — Seattle, WA</li>
          <li>19 Dutch — 482 Units — New York, NY</li>
        </ul>
      </section>

      <section style={{marginTop: '40px'}}>
        <h2>Previously Managed — Crescent Heights</h2>
        <ul>
          <li>NEMA San Francisco — 754 Units — San Francisco, CA</li>
          <li>NEMA Boston (The Metlo) — 414 Units — Boston, MA</li>
          <li>Echelon at K Station (Echelon Chicago) — 350 Units — Chicago, IL</li>
          <li>Astoria Tower — 248 Units — Chicago, IL</li>
          <li>Burnham Pointe — 298 Units — Chicago, IL</li>
          <li>Park Michigan — 344 Units — Chicago, IL</li>
          <li>Walton on the Park (Two West Delaware) — 189 Units — Chicago, IL</li>
          <li>The LEX (Arrive Lex) — 335 Units — Chicago, IL</li>
          <li>North Harbor Tower — 600 Units — Chicago, IL</li>
        </ul>
      </section>
    </main>
  );
}
