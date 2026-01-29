import { EDITORIAL_ERAS } from '../data/types';
import './Methodology.css';

export default function Methodology() {
  return (
    <div className="methodology-page">
      <header className="page-header">
        <h1>Methodology</h1>
        <p>How we measure inequality in crossword fill</p>
      </header>

      <section className="methodology-section">
        <h2>Overview</h2>
        <p>
          This project applies economic inequality metrics to crossword puzzle analysis.
          By treating each answer's frequency as analogous to income or wealth, we can
          measure how concentrated the crossword vocabulary is—whether a small set of
          words dominates or whether the distribution is more egalitarian.
        </p>
      </section>

      <section className="methodology-section">
        <h2>The Gini Coefficient</h2>
        <p>
          The Gini coefficient is the most widely used measure of inequality. It ranges
          from 0 (perfect equality, where every answer appears equally often) to 1
          (perfect inequality, where one answer accounts for everything).
        </p>

        <div className="formula-box">
          <h4>Formula</h4>
          <p className="formula">
            G = (2 · Σᵢ(i · yᵢ)) / (n · Σᵢyᵢ) − (n + 1) / n
          </p>
          <p className="formula-note">
            Where yᵢ are the counts sorted in ascending order, i is the rank (1-indexed),
            and n is the number of unique answers.
          </p>
        </div>

        <h3>Interpreting Gini Values</h3>
        <div className="interpretation-grid">
          <div className="interp-card">
            <span className="range">0.0 – 0.30</span>
            <span className="label">Low Inequality</span>
            <p>Answers are relatively evenly distributed. Comparable to Scandinavian countries.</p>
          </div>
          <div className="interp-card">
            <span className="range">0.30 – 0.50</span>
            <span className="label">Moderate Inequality</span>
            <p>Some concentration exists but vocabulary is diverse. Like Western Europe.</p>
          </div>
          <div className="interp-card">
            <span className="range">0.50 – 0.70</span>
            <span className="label">High Inequality</span>
            <p>Significant concentration in common fill. Similar to the United States.</p>
          </div>
          <div className="interp-card">
            <span className="range">0.70 – 1.0</span>
            <span className="label">Very High Inequality</span>
            <p>Extreme concentration. A small set of answers dominates the grid.</p>
          </div>
        </div>
      </section>

      <section className="methodology-section">
        <h2>The Lorenz Curve</h2>
        <p>
          The Lorenz curve provides a visual representation of inequality. It plots
          the cumulative share of unique answers (x-axis) against the cumulative share
          of total occurrences (y-axis).
        </p>

        <div className="info-box">
          <h4>Reading the Curve</h4>
          <ul>
            <li>
              <strong>The diagonal line</strong> represents perfect equality—if 50% of
              answers accounted for 50% of occurrences.
            </li>
            <li>
              <strong>The actual curve</strong> bows below the diagonal. The more it
              bows, the greater the inequality.
            </li>
            <li>
              <strong>The shaded area</strong> between the curve and the diagonal
              represents the degree of inequality. The Gini coefficient equals twice
              this area.
            </li>
          </ul>
        </div>
      </section>

      <section className="methodology-section">
        <h2>Herfindahl-Hirschman Index (HHI)</h2>
        <p>
          The HHI is commonly used to measure market concentration. It's calculated by
          summing the squares of each answer's market share.
        </p>

        <div className="formula-box">
          <h4>Formula</h4>
          <p className="formula">
            HHI = Σᵢ(sᵢ)²
          </p>
          <p className="formula-note">
            Where sᵢ is the share of total occurrences for answer i.
            We report a normalized version scaled to [0, 1].
          </p>
        </div>

        <p>
          Unlike the Gini coefficient, HHI is more sensitive to the presence of very
          large "players"—in our case, extremely common crossword fill like ERA, ORE,
          and AREA.
        </p>
      </section>

      <section className="methodology-section">
        <h2>Top-K Concentration</h2>
        <p>
          A simple and intuitive measure: what percentage of all occurrences come from
          the top K most frequent answers?
        </p>

        <div className="info-box">
          <h4>Common Thresholds</h4>
          <ul>
            <li><strong>Top 10:</strong> The "1%" of crossword fill</li>
            <li><strong>Top 50:</strong> Core crossword vocabulary</li>
            <li><strong>Top 100:</strong> Common fill everyone knows</li>
            <li><strong>Top 500:</strong> Extended common vocabulary</li>
          </ul>
        </div>
      </section>

      <section className="methodology-section">
        <h2>Data Sources</h2>

        <div className="data-note">
          <h4>Note on Sample Data</h4>
          <p>
            This demonstration uses <strong>synthetic data</strong> that mimics realistic
            crossword frequency patterns. The distributions are modeled on known properties
            of NYT crossword fill, including power-law frequency distributions and the
            prevalence of "crosswordese."
          </p>
          <p>
            For production use, this would be replaced with actual data from
            <strong> XWordInfo</strong> or similar crossword databases.
          </p>
        </div>

        <h3>Editorial Eras</h3>
        <p>
          The NYT crossword has evolved significantly under different editors.
          Understanding these eras helps contextualize changes in inequality over time.
        </p>

        <div className="eras-list">
          {EDITORIAL_ERAS.map(era => (
            <div key={era.name} className="era-card">
              <h4>{era.name}</h4>
              <p className="era-editor">{era.editor} ({era.startYear}–{era.endYear})</p>
              <p className="era-description">{era.description}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="methodology-section">
        <h2>Limitations & Caveats</h2>
        <ul className="limitations-list">
          <li>
            <strong>Classification errors:</strong> Automatic categorization of entries
            (proper nouns, places, etc.) may be imprecise.
          </li>
          <li>
            <strong>NYT-specific:</strong> These metrics reflect only the New York Times
            crossword, which has its own editorial style and constructor pool.
          </li>
          <li>
            <strong>Metaphorical inequality:</strong> Crossword inequality is not the same
            as economic inequality—high concentration may not be "bad" and could simply
            reflect practical grid construction constraints.
          </li>
          <li>
            <strong>Temporal bias:</strong> More recent puzzles are often better documented,
            which may affect historical comparisons.
          </li>
        </ul>
      </section>

      <section className="methodology-section">
        <h2>Technical Implementation</h2>
        <p>This project is built with:</p>
        <ul className="tech-list">
          <li><strong>React</strong> with TypeScript for the UI</li>
          <li><strong>D3.js</strong> for data visualization</li>
          <li><strong>Vite</strong> for fast development and building</li>
        </ul>
        <p>
          All metrics are computed client-side from precomputed frequency distributions.
          The Lorenz curve and rank-frequency visualizations are generated dynamically
          using D3.
        </p>
      </section>

      <section className="methodology-section references">
        <h2>References</h2>
        <ul>
          <li>
            Gini, C. (1912). "Variabilità e mutabilità" (Variability and Mutability)
          </li>
          <li>
            Lorenz, M. O. (1905). "Methods of Measuring the Concentration of Wealth"
          </li>
          <li>
            Herfindahl, O. C. (1950). "Concentration in the U.S. Steel Industry"
          </li>
        </ul>
      </section>
    </div>
  );
}
