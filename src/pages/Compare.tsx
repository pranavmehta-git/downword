import { useState, useMemo } from 'react';
import { DECADE_DATA, DAY_DATA } from '../data/sampleData';
import type { DayOfWeek, AnswerFrequency } from '../data/types';
import { DAYS_OF_WEEK } from '../data/types';
import { calculateAllMetrics, compareDifferences } from '../utils/metrics';
import LorenzChart from '../components/LorenzChart';
import './Compare.css';

type CompareMode = 'decades' | 'days';

interface Selection {
  type: 'decade' | 'day';
  value: number | DayOfWeek;
  label: string;
}

const PRESET_COMPARISONS: { label: string; a: Selection; b: Selection }[] = [
  {
    label: '1980s vs 2020s',
    a: { type: 'decade', value: 1980, label: '1980s' },
    b: { type: 'decade', value: 2020, label: '2020s' },
  },
  {
    label: 'Monday vs Saturday',
    a: { type: 'day', value: 'Monday', label: 'Monday' },
    b: { type: 'day', value: 'Saturday', label: 'Saturday' },
  },
  {
    label: '1990s vs 2010s',
    a: { type: 'decade', value: 1990, label: '1990s' },
    b: { type: 'decade', value: 2010, label: '2010s' },
  },
  {
    label: 'Tuesday vs Friday',
    a: { type: 'day', value: 'Tuesday', label: 'Tuesday' },
    b: { type: 'day', value: 'Friday', label: 'Friday' },
  },
];

function getFrequencies(selection: Selection): AnswerFrequency[] {
  if (selection.type === 'decade') {
    return DECADE_DATA[selection.value as number] || [];
  }
  return DAY_DATA[selection.value as DayOfWeek] || [];
}

export default function Compare() {
  const [mode, setMode] = useState<CompareMode>('decades');
  const [selectionA, setSelectionA] = useState<Selection>({
    type: 'decade',
    value: 1980,
    label: '1980s',
  });
  const [selectionB, setSelectionB] = useState<Selection>({
    type: 'decade',
    value: 2020,
    label: '2020s',
  });

  const frequenciesA = useMemo(() => getFrequencies(selectionA), [selectionA]);
  const frequenciesB = useMemo(() => getFrequencies(selectionB), [selectionB]);

  const metricsA = useMemo(() => calculateAllMetrics(frequenciesA), [frequenciesA]);
  const metricsB = useMemo(() => calculateAllMetrics(frequenciesB), [frequenciesB]);

  const differences = useMemo(
    () => compareDifferences(frequenciesA, frequenciesB),
    [frequenciesA, frequenciesB]
  );

  const giniDiff = metricsB.gini - metricsA.gini;
  const giniChangePercent = metricsA.gini > 0 ? (giniDiff / metricsA.gini) * 100 : 0;

  const handleModeChange = (newMode: CompareMode) => {
    setMode(newMode);
    if (newMode === 'decades') {
      setSelectionA({ type: 'decade', value: 1980, label: '1980s' });
      setSelectionB({ type: 'decade', value: 2020, label: '2020s' });
    } else {
      setSelectionA({ type: 'day', value: 'Monday', label: 'Monday' });
      setSelectionB({ type: 'day', value: 'Saturday', label: 'Saturday' });
    }
  };

  const handlePresetClick = (preset: typeof PRESET_COMPARISONS[0]) => {
    setSelectionA(preset.a);
    setSelectionB(preset.b);
    setMode(preset.a.type === 'decade' ? 'decades' : 'days');
  };

  return (
    <div className="compare-page">
      <header className="page-header">
        <h1>Compare Distributions</h1>
        <p>See how crossword inequality differs across time periods and difficulty levels</p>
      </header>

      <section className="presets-section">
        <h3>Quick Comparisons</h3>
        <div className="presets-grid">
          {PRESET_COMPARISONS.map(preset => (
            <button
              key={preset.label}
              className={`preset-btn ${
                selectionA.label === preset.a.label && selectionB.label === preset.b.label
                  ? 'active'
                  : ''
              }`}
              onClick={() => handlePresetClick(preset)}
            >
              {preset.label}
            </button>
          ))}
        </div>
      </section>

      <section className="selectors-section">
        <div className="mode-toggle">
          <button
            className={mode === 'decades' ? 'active' : ''}
            onClick={() => handleModeChange('decades')}
          >
            Compare Decades
          </button>
          <button
            className={mode === 'days' ? 'active' : ''}
            onClick={() => handleModeChange('days')}
          >
            Compare Days
          </button>
        </div>

        <div className="selectors-row">
          <div className="selector">
            <label>Selection A</label>
            {mode === 'decades' ? (
              <select
                value={selectionA.value as number}
                onChange={e => {
                  const val = Number(e.target.value);
                  setSelectionA({ type: 'decade', value: val, label: `${val}s` });
                }}
              >
                <option value={1980}>1980s</option>
                <option value={1990}>1990s</option>
                <option value={2000}>2000s</option>
                <option value={2010}>2010s</option>
                <option value={2020}>2020s</option>
              </select>
            ) : (
              <select
                value={selectionA.value as DayOfWeek}
                onChange={e => {
                  const val = e.target.value as DayOfWeek;
                  setSelectionA({ type: 'day', value: val, label: val });
                }}
              >
                {DAYS_OF_WEEK.map(day => (
                  <option key={day} value={day}>
                    {day}
                  </option>
                ))}
              </select>
            )}
          </div>

          <span className="vs-label">vs</span>

          <div className="selector">
            <label>Selection B</label>
            {mode === 'decades' ? (
              <select
                value={selectionB.value as number}
                onChange={e => {
                  const val = Number(e.target.value);
                  setSelectionB({ type: 'decade', value: val, label: `${val}s` });
                }}
              >
                <option value={1980}>1980s</option>
                <option value={1990}>1990s</option>
                <option value={2000}>2000s</option>
                <option value={2010}>2010s</option>
                <option value={2020}>2020s</option>
              </select>
            ) : (
              <select
                value={selectionB.value as DayOfWeek}
                onChange={e => {
                  const val = e.target.value as DayOfWeek;
                  setSelectionB({ type: 'day', value: val, label: val });
                }}
              >
                {DAYS_OF_WEEK.map(day => (
                  <option key={day} value={day}>
                    {day}
                  </option>
                ))}
              </select>
            )}
          </div>
        </div>
      </section>

      <section className="comparison-results">
        <div className="lorenz-comparison">
          <h2>Lorenz Curve Comparison</h2>
          <div className="lorenz-container">
            <LorenzChart
              frequencies={frequenciesA}
              width={700}
              height={450}
              color="#e94560"
              label={selectionA.label}
              comparisonData={{
                frequencies: frequenciesB,
                color: '#4ecdc4',
                label: selectionB.label,
              }}
            />
          </div>
        </div>

        <div className="metrics-comparison">
          <h2>Metrics Comparison</h2>

          <div className="comparison-table">
            <div className="comparison-header">
              <span>Metric</span>
              <span className="color-a">{selectionA.label}</span>
              <span className="color-b">{selectionB.label}</span>
              <span>Change</span>
            </div>

            <div className="comparison-row">
              <span className="metric-name">Gini Coefficient</span>
              <span className="value">{(metricsA.gini * 100).toFixed(1)}</span>
              <span className="value">{(metricsB.gini * 100).toFixed(1)}</span>
              <span className={`change ${giniDiff > 0 ? 'positive' : giniDiff < 0 ? 'negative' : ''}`}>
                {giniDiff > 0 ? '+' : ''}{(giniDiff * 100).toFixed(1)}
                <small> ({giniChangePercent > 0 ? '+' : ''}{giniChangePercent.toFixed(1)}%)</small>
              </span>
            </div>

            <div className="comparison-row">
              <span className="metric-name">HHI (normalized)</span>
              <span className="value">{(metricsA.hhi * 100).toFixed(2)}%</span>
              <span className="value">{(metricsB.hhi * 100).toFixed(2)}%</span>
              <span className={`change ${metricsB.hhi > metricsA.hhi ? 'positive' : 'negative'}`}>
                {((metricsB.hhi - metricsA.hhi) * 100).toFixed(2)}%
              </span>
            </div>

            <div className="comparison-row">
              <span className="metric-name">Top 10 Share</span>
              <span className="value">
                {((metricsA.topKShare.find(t => t.k === 10)?.share ?? 0) * 100).toFixed(1)}%
              </span>
              <span className="value">
                {((metricsB.topKShare.find(t => t.k === 10)?.share ?? 0) * 100).toFixed(1)}%
              </span>
              <span className="change">
                {(
                  ((metricsB.topKShare.find(t => t.k === 10)?.share ?? 0) -
                    (metricsA.topKShare.find(t => t.k === 10)?.share ?? 0)) *
                  100
                ).toFixed(1)}%
              </span>
            </div>

            <div className="comparison-row">
              <span className="metric-name">Unique Answers</span>
              <span className="value">{metricsA.uniqueAnswers.toLocaleString()}</span>
              <span className="value">{metricsB.uniqueAnswers.toLocaleString()}</span>
              <span className="change">
                {metricsB.uniqueAnswers - metricsA.uniqueAnswers > 0 ? '+' : ''}
                {metricsB.uniqueAnswers - metricsA.uniqueAnswers}
              </span>
            </div>

            <div className="comparison-row">
              <span className="metric-name">Total Entries</span>
              <span className="value">{metricsA.totalEntries.toLocaleString()}</span>
              <span className="value">{metricsB.totalEntries.toLocaleString()}</span>
              <span className="change">
                {metricsB.totalEntries - metricsA.totalEntries > 0 ? '+' : ''}
                {(metricsB.totalEntries - metricsA.totalEntries).toLocaleString()}
              </span>
            </div>
          </div>
        </div>

        <div className="differences-section">
          <h2>Notable Differences</h2>

          <div className="diff-grid">
            <div className="diff-card">
              <h3>Biggest Gainers</h3>
              <p className="diff-description">
                Answers that increased their share from {selectionA.label} to {selectionB.label}
              </p>
              <ul className="diff-list">
                {differences.biggestGainers.slice(0, 5).map(item => (
                  <li key={item.answer}>
                    <span className="answer">{item.answer}</span>
                    <span className="change positive">
                      +{(item.change * 100).toFixed(2)}%
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="diff-card">
              <h3>Biggest Losers</h3>
              <p className="diff-description">
                Answers that decreased their share from {selectionA.label} to {selectionB.label}
              </p>
              <ul className="diff-list">
                {differences.biggestLosers.slice(0, 5).map(item => (
                  <li key={item.answer}>
                    <span className="answer">{item.answer}</span>
                    <span className="change negative">
                      {(item.change * 100).toFixed(2)}%
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="interpretation-section">
          <h2>Interpretation</h2>
          <div className="interpretation-content">
            {giniDiff > 0.02 ? (
              <p>
                <strong>{selectionB.label}</strong> shows <em>higher inequality</em> than{' '}
                <strong>{selectionA.label}</strong>. This means crossword fill is more
                concentrated—a smaller set of answers dominates a larger share of total occurrences.
              </p>
            ) : giniDiff < -0.02 ? (
              <p>
                <strong>{selectionB.label}</strong> shows <em>lower inequality</em> than{' '}
                <strong>{selectionA.label}</strong>. This means crossword fill is more
                diverse—answers are distributed more evenly across the vocabulary.
              </p>
            ) : (
              <p>
                <strong>{selectionA.label}</strong> and <strong>{selectionB.label}</strong> show
                similar levels of inequality. The vocabulary concentration is comparable between
                these two selections.
              </p>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
