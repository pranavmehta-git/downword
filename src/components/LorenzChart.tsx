import { useEffect, useRef } from 'react';
import * as d3 from 'd3';
import type { AnswerFrequency, LorenzPoint } from '../data/types';
import { calculateLorenzCurve, calculateGini } from '../utils/metrics';
import './LorenzChart.css';

interface LorenzChartProps {
  frequencies: AnswerFrequency[];
  width?: number;
  height?: number;
  showGini?: boolean;
  color?: string;
  label?: string;
  comparisonData?: {
    frequencies: AnswerFrequency[];
    color: string;
    label: string;
  };
}

export default function LorenzChart({
  frequencies,
  width = 500,
  height = 400,
  showGini = true,
  color = '#e94560',
  label = 'Distribution',
  comparisonData,
}: LorenzChartProps) {
  const svgRef = useRef<SVGSVGElement>(null);

  useEffect(() => {
    if (!svgRef.current) return;

    const svg = d3.select(svgRef.current);
    svg.selectAll('*').remove();

    const margin = { top: 20, right: 30, bottom: 50, left: 60 };
    const innerWidth = width - margin.left - margin.right;
    const innerHeight = height - margin.top - margin.bottom;

    const g = svg
      .append('g')
      .attr('transform', `translate(${margin.left},${margin.top})`);

    // Scales
    const xScale = d3.scaleLinear().domain([0, 1]).range([0, innerWidth]);
    const yScale = d3.scaleLinear().domain([0, 1]).range([innerHeight, 0]);

    // Grid lines
    g.append('g')
      .attr('class', 'grid')
      .attr('transform', `translate(0,${innerHeight})`)
      .call(
        d3.axisBottom(xScale)
          .tickSize(-innerHeight)
          .tickFormat(() => '')
          .ticks(10)
      )
      .selectAll('line')
      .attr('stroke', '#333')
      .attr('stroke-dasharray', '2,2');

    g.append('g')
      .attr('class', 'grid')
      .call(
        d3.axisLeft(yScale)
          .tickSize(-innerWidth)
          .tickFormat(() => '')
          .ticks(10)
      )
      .selectAll('line')
      .attr('stroke', '#333')
      .attr('stroke-dasharray', '2,2');

    // Axes
    g.append('g')
      .attr('transform', `translate(0,${innerHeight})`)
      .call(d3.axisBottom(xScale).tickFormat(d => `${(d as number) * 100}%`))
      .selectAll('text')
      .attr('fill', '#888');

    g.append('g')
      .call(d3.axisLeft(yScale).tickFormat(d => `${(d as number) * 100}%`))
      .selectAll('text')
      .attr('fill', '#888');

    // Axis labels
    g.append('text')
      .attr('x', innerWidth / 2)
      .attr('y', innerHeight + 40)
      .attr('text-anchor', 'middle')
      .attr('fill', '#888')
      .text('Cumulative share of unique answers');

    g.append('text')
      .attr('transform', 'rotate(-90)')
      .attr('x', -innerHeight / 2)
      .attr('y', -45)
      .attr('text-anchor', 'middle')
      .attr('fill', '#888')
      .text('Cumulative share of occurrences');

    // Line of equality (diagonal)
    g.append('line')
      .attr('x1', 0)
      .attr('y1', innerHeight)
      .attr('x2', innerWidth)
      .attr('y2', 0)
      .attr('stroke', '#666')
      .attr('stroke-width', 2)
      .attr('stroke-dasharray', '5,5');

    // Line generator
    const line = d3.line<LorenzPoint>()
      .x(d => xScale(d.x))
      .y(d => yScale(d.y))
      .curve(d3.curveMonotoneX);

    // Area generator for shading
    const area = d3.area<LorenzPoint>()
      .x(d => xScale(d.x))
      .y0(d => yScale(d.x)) // The equality line
      .y1(d => yScale(d.y))
      .curve(d3.curveMonotoneX);

    // Main Lorenz curve
    const lorenzData = calculateLorenzCurve(frequencies);
    const gini = calculateGini(frequencies);

    // Shaded area between curve and equality line
    g.append('path')
      .datum(lorenzData)
      .attr('fill', color)
      .attr('fill-opacity', 0.2)
      .attr('d', area);

    // Lorenz curve
    g.append('path')
      .datum(lorenzData)
      .attr('fill', 'none')
      .attr('stroke', color)
      .attr('stroke-width', 3)
      .attr('d', line);

    // Comparison curve if provided
    if (comparisonData) {
      const comparisonLorenz = calculateLorenzCurve(comparisonData.frequencies);
      const comparisonGini = calculateGini(comparisonData.frequencies);

      g.append('path')
        .datum(comparisonLorenz)
        .attr('fill', 'none')
        .attr('stroke', comparisonData.color)
        .attr('stroke-width', 3)
        .attr('stroke-dasharray', '8,4')
        .attr('d', line);

      // Legend for comparison
      const legend = g.append('g')
        .attr('transform', `translate(${innerWidth - 150}, 10)`);

      legend.append('line')
        .attr('x1', 0)
        .attr('y1', 5)
        .attr('x2', 25)
        .attr('y2', 5)
        .attr('stroke', color)
        .attr('stroke-width', 3);

      legend.append('text')
        .attr('x', 30)
        .attr('y', 9)
        .attr('fill', '#ccc')
        .attr('font-size', '12px')
        .text(`${label} (${(gini * 100).toFixed(1)})`);

      legend.append('line')
        .attr('x1', 0)
        .attr('y1', 25)
        .attr('x2', 25)
        .attr('y2', 25)
        .attr('stroke', comparisonData.color)
        .attr('stroke-width', 3)
        .attr('stroke-dasharray', '8,4');

      legend.append('text')
        .attr('x', 30)
        .attr('y', 29)
        .attr('fill', '#ccc')
        .attr('font-size', '12px')
        .text(`${comparisonData.label} (${(comparisonGini * 100).toFixed(1)})`);
    } else if (showGini) {
      // Gini annotation
      g.append('text')
        .attr('x', innerWidth - 10)
        .attr('y', 25)
        .attr('text-anchor', 'end')
        .attr('fill', color)
        .attr('font-size', '16px')
        .attr('font-weight', 'bold')
        .text(`Gini: ${(gini * 100).toFixed(1)}`);
    }

    // Equality line label
    g.append('text')
      .attr('x', innerWidth - 60)
      .attr('y', 70)
      .attr('fill', '#666')
      .attr('font-size', '11px')
      .text('Perfect equality');

  }, [frequencies, width, height, showGini, color, label, comparisonData]);

  return (
    <svg
      ref={svgRef}
      width={width}
      height={height}
      className="lorenz-chart"
    />
  );
}
