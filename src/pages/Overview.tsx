import { useMemo } from 'react';
import { Link } from 'react-router-dom';
import { getAllFrequencies } from '../data/sampleData';
import { calculateAllMetrics, formatGiniWithContext, getTopAnswers } from '../utils/metrics';
import LorenzChart from '../components/LorenzChart';
import './Overview.css';

export default function Overview() {
  const frequencies = useMemo(() => getAllFrequencies(), []);
  const metrics = useMemo(() => calculateAllMetrics(frequencies), [frequencies]);
  const topAnswers = useMemo(() => getTopAnswers(frequencies, 10), [frequencies]);
  const giniContext = useMemo(() => formatGiniWithContext(metrics.gini), [metrics.gini]);

  return (
    <div className="overview-page">
      <header className="hero">
        <h1>The Crossword Gini Coefficient</h1>
        <p className="subtitle">
          Measuring cultural concentration and inequality in NYT crossword fill
        </p>
      </header>

      <section className="intro-section">
        <h2>What is Crossword Inequality?</h2>
        <p>
          Crossword puzzles are more than word games—they're cultural artifacts encoding
          shared knowledge, references, and norms. But how <em>concentrated</em> is this
          cultural content? Do a handful of words dominate the grid, or is the vocabulary
          diverse?
        </p>
        <p>
          This project applies <strong>inequality metrics</strong> from economics to
          crossword analysis. Just as the Gini coefficient measures income inequality
          in societies, we can use it to measure how unevenly crossword fill is distributed.
        </p>
      </section>

      <section className="metrics-overview">
        <div className="big-number-card">
          <span className="big-number">{giniContext.value}</span>
          <span className="big-label">Gini Coefficient</span>
          <span className="big-context">{giniContext.interpretation}</span>
        </div>

        <div className="metrics-grid">
          <div className="metric-card">
            <span className="metric-value">{metrics.uniqueAnswers.toLocaleString()}</span>
            <span className="metric-label">Unique Answers</span>
          </div>
          <div className="metric-card">
            <span className="metric-value">{metrics.totalEntries.toLocaleString()}</span>
            <span className="metric-label">Total Occurrences</span>
          </div>
          <div className="metric-card">
            <span className="metric-value">
              {(metrics.topKShare.find(t => t.k === 10)?.share ?? 0 * 100).toFixed(1)}%
            </span>
            <span className="metric-label">Top 10 Answers Share</span>
          </div>
          <div className="metric-card">
            <span className="metric-value">{(metrics.hhi * 100).toFixed(2)}%</span>
            <span className="metric-label">HHI (normalized)</span>
          </div>
        </div>
      </section>

      <section className="lorenz-section">
        <h2>The Lorenz Curve of Crossword Fill</h2>
        <p>
          The Lorenz curve visualizes inequality. The x-axis shows the cumulative
          percentage of unique answers (from least to most frequent), while the y-axis
          shows their cumulative share of total occurrences.
        </p>
        <p>
          A perfectly equal distribution would follow the diagonal line. The more the
          curve bows away from the diagonal, the more concentrated the distribution.
        </p>
        <div className="lorenz-container">
          <LorenzChart frequencies={frequencies} width={600} height={400} />
        </div>
      </section>

      <section className="top-answers-section">
        <h2>The Crossword 1%</h2>
        <p>
          These answers appear most frequently across NYT crosswords. Many are
          "crosswordese"—short words with common letters that fit easily into grids.
        </p>
        <div className="top-answers-grid">
          {topAnswers.map((answer, index) => (
            <div key={answer.answer} className="top-answer-card">
              <span className="rank">#{index + 1}</span>
              <span className="answer">{answer.answer}</span>
              <span className="count">{answer.count.toLocaleString()} times</span>
            </div>
          ))}
        </div>
      </section>

      <section className="cta-section">
        <h2>Explore Further</h2>
        <div className="cta-grid">
          <Link to="/explore" className="cta-card">
            <h3>Interactive Explorer</h3>
            <p>Filter by decade, day of week, and category to see how inequality varies.</p>
          </Link>
          <Link to="/compare" className="cta-card">
            <h3>Compare Distributions</h3>
            <p>See how inequality differs between eras, difficulty levels, and more.</p>
          </Link>
          <Link to="/methodology" className="cta-card">
            <h3>Methodology</h3>
            <p>Learn how these metrics are calculated and what they mean.</p>
          </Link>
        </div>
      </section>
    </div>
  );
}
