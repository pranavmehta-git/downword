import { useEffect, useRef } from 'react';
import * as d3 from 'd3';
import type { AnswerFrequency } from '../data/types';
import './RankFrequencyChart.css';

interface RankFrequencyChartProps {
  frequencies: AnswerFrequency[];
  width?: number;
  height?: number;
  color?: string;
  logScale?: boolean;
  maxRank?: number;
}

export default function RankFrequencyChart({
  frequencies,
  width = 500,
  height = 400,
  color = '#e94560',
  logScale = true,
  maxRank = 100,
}: RankFrequencyChartProps) {
  const svgRef = useRef<SVGSVGElement>(null);

  useEffect(() => {
    if (!svgRef.current || frequencies.length === 0) return;

    const svg = d3.select(svgRef.current);
    svg.selectAll('*').remove();

    const margin = { top: 20, right: 30, bottom: 50, left: 70 };
    const innerWidth = width - margin.left - margin.right;
    const innerHeight = height - margin.top - margin.bottom;

    const g = svg
      .append('g')
      .attr('transform', `translate(${margin.left},${margin.top})`);

    // Sort and slice data
    const sortedData = [...frequencies]
      .sort((a, b) => b.count - a.count)
      .slice(0, maxRank)
      .map((d, i) => ({ ...d, rank: i + 1 }));

    // Scales
    const xScale = logScale
      ? d3.scaleLog().domain([1, maxRank]).range([0, innerWidth])
      : d3.scaleLinear().domain([1, maxRank]).range([0, innerWidth]);

    const maxCount = d3.max(sortedData, d => d.count) || 1;
    const minCount = d3.min(sortedData, d => d.count) || 1;

    const yScale = logScale
      ? d3.scaleLog().domain([minCount, maxCount]).range([innerHeight, 0])
      : d3.scaleLinear().domain([0, maxCount]).range([innerHeight, 0]);

    // Grid lines
    g.append('g')
      .attr('class', 'grid')
      .attr('transform', `translate(0,${innerHeight})`)
      .call(
        d3.axisBottom(xScale)
          .tickSize(-innerHeight)
          .tickFormat(() => '')
          .ticks(5)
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
          .ticks(5)
      )
      .selectAll('line')
      .attr('stroke', '#333')
      .attr('stroke-dasharray', '2,2');

    // Axes
    g.append('g')
      .attr('transform', `translate(0,${innerHeight})`)
      .call(d3.axisBottom(xScale).ticks(5, '~s'))
      .selectAll('text')
      .attr('fill', '#888');

    g.append('g')
      .call(d3.axisLeft(yScale).ticks(5, '~s'))
      .selectAll('text')
      .attr('fill', '#888');

    // Axis labels
    g.append('text')
      .attr('x', innerWidth / 2)
      .attr('y', innerHeight + 40)
      .attr('text-anchor', 'middle')
      .attr('fill', '#888')
      .text(`Rank${logScale ? ' (log scale)' : ''}`);

    g.append('text')
      .attr('transform', 'rotate(-90)')
      .attr('x', -innerHeight / 2)
      .attr('y', -55)
      .attr('text-anchor', 'middle')
      .attr('fill', '#888')
      .text(`Frequency${logScale ? ' (log scale)' : ''}`);

    // Line
    const line = d3.line<{ rank: number; count: number }>()
      .x(d => xScale(d.rank))
      .y(d => yScale(d.count))
      .curve(d3.curveMonotoneX);

    g.append('path')
      .datum(sortedData)
      .attr('fill', 'none')
      .attr('stroke', color)
      .attr('stroke-width', 2.5)
      .attr('d', line);

    // Points for top 10
    const topPoints = sortedData.slice(0, 10);

    g.selectAll('.point')
      .data(topPoints)
      .enter()
      .append('circle')
      .attr('class', 'point')
      .attr('cx', d => xScale(d.rank))
      .attr('cy', d => yScale(d.count))
      .attr('r', 5)
      .attr('fill', color);

    // Tooltip
    const tooltip = d3.select('body')
      .append('div')
      .attr('class', 'rank-freq-tooltip')
      .style('opacity', 0)
      .style('position', 'absolute')
      .style('background', '#1a1a2e')
      .style('border', '1px solid #0f3460')
      .style('border-radius', '6px')
      .style('padding', '8px 12px')
      .style('font-size', '12px')
      .style('color', '#fff')
      .style('pointer-events', 'none');

    g.selectAll('.hover-area')
      .data(sortedData)
      .enter()
      .append('circle')
      .attr('class', 'hover-area')
      .attr('cx', d => xScale(d.rank))
      .attr('cy', d => yScale(d.count))
      .attr('r', 15)
      .attr('fill', 'transparent')
      .on('mouseover', (event, d) => {
        tooltip
          .style('opacity', 1)
          .html(`
            <strong>${d.answer}</strong><br/>
            Rank: #${d.rank}<br/>
            Count: ${d.count.toLocaleString()}
          `)
          .style('left', `${event.pageX + 10}px`)
          .style('top', `${event.pageY - 10}px`);
      })
      .on('mouseout', () => {
        tooltip.style('opacity', 0);
      });

    // Labels for top 5
    const labels = sortedData.slice(0, 5);

    g.selectAll('.label')
      .data(labels)
      .enter()
      .append('text')
      .attr('class', 'label')
      .attr('x', d => xScale(d.rank) + 8)
      .attr('y', d => yScale(d.count) - 8)
      .attr('fill', '#ccc')
      .attr('font-size', '10px')
      .text(d => d.answer);

    return () => {
      tooltip.remove();
    };
  }, [frequencies, width, height, color, logScale, maxRank]);

  return (
    <svg
      ref={svgRef}
      width={width}
      height={height}
      className="rank-frequency-chart"
    />
  );
}
