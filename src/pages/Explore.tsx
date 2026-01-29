import { useState, useMemo } from 'react';
import { DECADE_DATA, DAY_DATA, getAllFrequencies, getFrequenciesByCategory } from '../data/sampleData';
import type { DayOfWeek, EntryCategory } from '../data/types';
import { DAYS_OF_WEEK } from '../data/types';
import { calculateAllMetrics, getTopAnswers, formatGiniWithContext } from '../utils/metrics';
import LorenzChart from '../components/LorenzChart';
import RankFrequencyChart from '../components/RankFrequencyChart';
import './Explore.css';

type FilterMode = 'all' | 'decade' | 'day' | 'category';

export default function Explore() {
  const [filterMode, setFilterMode] = useState<FilterMode>('all');
  const [selectedDecade, setSelectedDecade] = useState<number>(2010);
  const [selectedDay, setSelectedDay] = useState<DayOfWeek>('Monday');
  const [selectedCategory, setSelectedCategory] = useState<EntryCategory>('generic');

  const frequencies = useMemo(() => {
    switch (filterMode) {
      case 'decade':
        return DECADE_DATA[selectedDecade] || [];
      case 'day':
        return DAY_DATA[selectedDay] || [];
      case 'category':
        return getFrequenciesByCategory(selectedCategory);
      default:
        return getAllFrequencies();
    }
  }, [filterMode, selectedDecade, selectedDay, selectedCategory]);

  const metrics = useMemo(() => calculateAllMetrics(frequencies), [frequencies]);
  const topAnswers = useMemo(() => getTopAnswers(frequencies, 20), [frequencies]);
  const giniContext = useMemo(() => formatGiniWithContext(metrics.gini), [metrics.gini]);

  const filterLabel = useMemo(() => {
    switch (filterMode) {
      case 'decade':
        return `${selectedDecade}s`;
      case 'day':
        return selectedDay;
      case 'category':
        return selectedCategory.replace('_', ' ');
      default:
        return 'All Data';
    }
  }, [filterMode, selectedDecade, selectedDay, selectedCategory]);

  return (
    <div className="explore-page">
      <header className="page-header">
        <h1>Explore Inequality</h1>
        <p>Filter and analyze crossword fill inequality by different dimensions</p>
      </header>

      <div className="explore-layout">
        <aside className="filters-panel">
          <h3>Filter By</h3>

          <div className="filter-group">
            <label>
              <input
                type="radio"
                name="filterMode"
                checked={filterMode === 'all'}
                onChange={() => setFilterMode('all')}
              />
              All Data
            </label>
          </div>

          <div className="filter-group">
            <label>
              <input
                type="radio"
                name="filterMode"
                checked={filterMode === 'decade'}
                onChange={() => setFilterMode('decade')}
              />
              By Decade
            </label>
            {filterMode === 'decade' && (
              <select
                value={selectedDecade}
                onChange={e => setSelectedDecade(Number(e.target.value))}
                className="filter-select"
              >
                <option value={1980}>1980s (Maleska Era)</option>
                <option value={1990}>1990s</option>
                <option value={2000}>2000s (Early Shortz)</option>
                <option value={2010}>2010s</option>
                <option value={2020}>2020s (Modern)</option>
              </select>
            )}
          </div>

          <div className="filter-group">
            <label>
              <input
                type="radio"
                name="filterMode"
                checked={filterMode === 'day'}
                onChange={() => setFilterMode('day')}
              />
              By Day of Week
            </label>
            {filterMode === 'day' && (
              <select
                value={selectedDay}
                onChange={e => setSelectedDay(e.target.value as DayOfWeek)}
                className="filter-select"
              >
                {DAYS_OF_WEEK.map(day => (
                  <option key={day} value={day}>
                    {day}
                  </option>
                ))}
              </select>
            )}
          </div>

          <div className="filter-group">
            <label>
              <input
                type="radio"
                name="filterMode"
                checked={filterMode === 'category'}
                onChange={() => setFilterMode('category')}
              />
              By Category
            </label>
            {filterMode === 'category' && (
              <select
                value={selectedCategory}
                onChange={e => setSelectedCategory(e.target.value as EntryCategory)}
                className="filter-select"
              >
                <option value="generic">Generic Fill</option>
                <option value="proper_noun">Proper Nouns</option>
                <option value="place">Places</option>
                <option value="abbreviation">Abbreviations</option>
              </select>
            )}
          </div>

          <div className="filter-summary">
            <span className="summary-label">Showing:</span>
            <span className="summary-value">{filterLabel}</span>
          </div>
        </aside>

        <main className="explore-main">
          <section className="metrics-summary">
            <div className="gini-display">
              <span className="gini-value">{giniContext.value}</span>
              <span className="gini-label">Gini Coefficient</span>
            </div>
            <div className="metrics-row">
              <div className="metric-item">
                <span className="value">{metrics.uniqueAnswers.toLocaleString()}</span>
                <span className="label">Unique Answers</span>
              </div>
              <div className="metric-item">
                <span className="value">{metrics.totalEntries.toLocaleString()}</span>
                <span className="label">Total Occurrences</span>
              </div>
              <div className="metric-item">
                <span className="value">
                  {((metrics.topKShare.find(t => t.k === 10)?.share ?? 0) * 100).toFixed(1)}%
                </span>
                <span className="label">Top 10 Share</span>
              </div>
              <div className="metric-item">
                <span className="value">
                  {((metrics.topKShare.find(t => t.k === 50)?.share ?? 0) * 100).toFixed(1)}%
                </span>
                <span className="label">Top 50 Share</span>
              </div>
            </div>
          </section>

          <div className="charts-grid">
            <section className="chart-section">
              <h2>Lorenz Curve</h2>
              <p className="chart-description">
                The curve shows cumulative distribution. The shaded area represents
                inequality—larger area means more concentration.
              </p>
              <div className="chart-container">
                <LorenzChart
                  frequencies={frequencies}
                  width={500}
                  height={350}
                  label={filterLabel}
                />
              </div>
            </section>

            <section className="chart-section">
              <h2>Rank-Frequency</h2>
              <p className="chart-description">
                Shows how quickly frequency drops off. A steep curve indicates
                high concentration in top answers.
              </p>
              <div className="chart-container">
                <RankFrequencyChart
                  frequencies={frequencies}
                  width={500}
                  height={350}
                />
              </div>
            </section>
          </div>

          <section className="top-answers">
            <h2>Top 20 Answers</h2>
            <p className="section-description">
              The most frequent answers in this selection
            </p>
            <div className="answers-table">
              <div className="table-header">
                <span>Rank</span>
                <span>Answer</span>
                <span>Count</span>
                <span>Share</span>
              </div>
              {topAnswers.map((answer, index) => (
                <div key={answer.answer} className="table-row">
                  <span className="rank">#{index + 1}</span>
                  <span className="answer">{answer.answer}</span>
                  <span className="count">{answer.count.toLocaleString()}</span>
                  <span className="share">
                    {((answer.count / metrics.totalEntries) * 100).toFixed(2)}%
                  </span>
                </div>
              ))}
            </div>
          </section>

          <section className="interpretation">
            <h2>What This Means</h2>
            <div className="interpretation-content">
              <p>{giniContext.interpretation}</p>
              <p className="comparison">{giniContext.comparison}</p>
            </div>
          </section>
        </main>
      </div>
    </div>
  );
}
