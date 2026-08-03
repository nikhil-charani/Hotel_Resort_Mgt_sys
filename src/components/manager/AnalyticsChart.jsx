import React from 'react';

export default function AnalyticsChart({ title, type = 'bar', data = [], xKey = 'name', yKey = 'value' }) {
  if (!data || data.length === 0) {
    return (
      <div className="glass-panel p-6 rounded-2xl border border-white/10 h-72 flex items-center justify-center text-xs text-slate-500 font-light">
        No performance records loaded.
      </div>
    );
  }

  const values = data.map(d => d[yKey]);
  const maxValue = Math.max(...values, 100);

  // Chart drawing helper dimensions
  const height = 180;
  const width = 450;
  const padding = 30;
  const chartHeight = height - 2 * padding;
  const chartWidth = width - 2 * padding;

  const renderBarChart = () => {
    const barWidth = (chartWidth / data.length) * 0.6;
    const spacing = (chartWidth / data.length) * 0.4;

    return (
      <svg viewBox={`0 0 ${width} ${height}`} className="w-full h-auto">
        <defs>
          <linearGradient id="barGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#eab308" stopOpacity="0.8" />
            <stop offset="100%" stopColor="#ca8a04" stopOpacity="0.1" />
          </linearGradient>
        </defs>
        {/* Gridlines */}
        {Array.from({ length: 4 }).map((_, i) => {
          const y = padding + (chartHeight / 3) * i;
          const valLabel = Math.round(maxValue - (maxValue / 3) * i);
          return (
            <g key={i} className="opacity-20">
              <line x1={padding} y1={y} x2={width - padding} y2={y} stroke="#cbd5e1" strokeWidth="0.5" strokeDasharray="3,3" />
              <text x={padding - 5} y={y + 4} fill="#cbd5e1" fontSize="8" textAnchor="end">{valLabel}</text>
            </g>
          );
        })}

        {/* Bars */}
        {data.map((item, idx) => {
          const val = item[yKey];
          const pct = val / maxValue;
          const barHeight = chartHeight * pct;
          const x = padding + idx * (barWidth + spacing) + spacing / 2;
          const y = height - padding - barHeight;

          return (
            <g key={idx} className="group">
              <rect
                x={x}
                y={y}
                width={barWidth}
                height={barHeight}
                fill="url(#barGrad)"
                stroke="#eab308"
                strokeWidth="1"
                rx="3"
                className="transition-all duration-300 hover:fill-gold-400 cursor-pointer"
              />
              {/* Tooltip on hover */}
              <text
                x={x + barWidth / 2}
                y={y - 6}
                fill="#eab308"
                fontSize="8"
                fontWeight="bold"
                textAnchor="middle"
                className="opacity-0 group-hover:opacity-100 transition-opacity duration-300"
              >
                ${val}
              </text>
              {/* X Axis Label */}
              <text
                x={x + barWidth / 2}
                y={height - padding + 15}
                fill="#94a3b8"
                fontSize="8"
                textAnchor="middle"
              >
                {item[xKey]}
              </text>
            </g>
          );
        })}
      </svg>
    );
  };

  const renderLineChart = () => {
    // Generate SVG path line points
    const points = data.map((item, idx) => {
      const val = item[yKey];
      const pct = val / maxValue;
      const x = padding + (chartWidth / (data.length - 1 || 1)) * idx;
      const y = height - padding - chartHeight * pct;
      return { x, y, val, name: item[xKey] };
    });

    const pathD = points.reduce((d, p, idx) => {
      return idx === 0 ? `M ${p.x} ${p.y}` : `${d} L ${p.x} ${p.y}`;
    }, '');

    const areaD = points.length > 0 
      ? `${pathD} L ${points[points.length - 1].x} ${height - padding} L ${points[0].x} ${height - padding} Z`
      : '';

    return (
      <svg viewBox={`0 0 ${width} ${height}`} className="w-full h-auto">
        <defs>
          <linearGradient id="areaGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#eab308" stopOpacity="0.25" />
            <stop offset="100%" stopColor="#eab308" stopOpacity="0" />
          </linearGradient>
          <filter id="glow" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="3" result="blur" />
            <feComposite in="SourceGraphic" in2="blur" operator="over" />
          </filter>
        </defs>

        {/* Gridlines */}
        {Array.from({ length: 4 }).map((_, i) => {
          const y = padding + (chartHeight / 3) * i;
          const valLabel = Math.round(maxValue - (maxValue / 3) * i);
          return (
            <g key={i} className="opacity-20">
              <line x1={padding} y1={y} x2={width - padding} y2={y} stroke="#cbd5e1" strokeWidth="0.5" />
              <text x={padding - 5} y={y + 4} fill="#cbd5e1" fontSize="8" textAnchor="end">{valLabel}</text>
            </g>
          );
        })}

        {/* Gradient Area under line */}
        <path d={areaD} fill="url(#areaGrad)" />

        {/* The line */}
        <path
          d={pathD}
          fill="none"
          stroke="#eab308"
          strokeWidth="2.5"
          filter="url(#glow)"
        />

        {/* Node Points & Tooltips */}
        {points.map((p, idx) => (
          <g key={idx} className="group">
            <circle
              cx={p.x}
              cy={p.y}
              r="4"
              fill="#0f172a"
              stroke="#eab308"
              strokeWidth="2"
              className="cursor-pointer hover:r-6 transition-all"
            />
            {/* Tooltip text */}
            <text
              x={p.x}
              y={p.y - 8}
              fill="#eab308"
              fontSize="8"
              fontWeight="bold"
              textAnchor="middle"
              className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-navy-950 px-1"
            >
              {p.val}
            </text>
            {/* X Labels */}
            <text
              x={p.x}
              y={height - padding + 15}
              fill="#94a3b8"
              fontSize="8"
              textAnchor="middle"
            >
              {p.name}
            </text>
          </g>
        ))}
      </svg>
    );
  };

  const renderPieChart = () => {
    const total = values.reduce((sum, v) => sum + v, 0) || 1;
    const radius = 50;
    const circumference = 2 * Math.PI * radius; // ~314.159
    let accumulatedPercent = 0;

    const colors = [
      '#eab308', // Gold
      '#3b82f6', // Blue
      '#10b981', // Green
      '#f43f5e', // Rose
      '#8b5cf6', // Purple
      '#f97316'  // Orange
    ];

    return (
      <div className="flex flex-col sm:flex-row items-center justify-around space-y-4 sm:space-y-0 pt-2">
        <svg viewBox="0 0 300 180" className="w-full max-w-[140px] h-auto">
          {data.map((item, idx) => {
            const val = item[yKey];
            const pct = val / total;
            const strokeLength = pct * circumference;
            const strokeOffset = circumference - strokeLength + (accumulatedPercent * circumference);
            accumulatedPercent -= pct; // offset goes backwards

            const color = colors[idx % colors.length];

            return (
              <circle
                key={idx}
                cx="150"
                cy="90"
                r={radius}
                fill="transparent"
                stroke={color}
                strokeWidth="15"
                strokeDasharray={`${strokeLength} ${circumference - strokeLength}`}
                strokeDashoffset={strokeOffset}
                transform="rotate(-90 150 90)"
                className="transition-all duration-300 hover:stroke-[18] cursor-pointer"
              />
            );
          })}
          {/* Inner Text for donut holes */}
          <text x="150" y="94" fill="#ffffff" fontSize="9" fontWeight="bold" textAnchor="middle">
            Share %
          </text>
        </svg>

        {/* Legend */}
        <div className="flex flex-col space-y-1.5 text-[10px] text-slate-300 w-full sm:w-auto">
          {data.map((item, idx) => {
            const val = item[yKey];
            const pct = Math.round((val / total) * 100);
            const color = colors[idx % colors.length];
            return (
              <div key={idx} className="flex items-center space-x-2">
                <span className="w-2.5 h-2.5 rounded-full shrink-0" style={{ backgroundColor: color }}></span>
                <span className="font-semibold text-slate-200">{item[xKey]}:</span>
                <span className="text-slate-400">{val} ({pct}%)</span>
              </div>
            );
          })}
        </div>
      </div>
    );
  };

  return (
    <div className="glass-panel p-6 rounded-2xl border border-white/10 bg-navy-900/30 space-y-4">
      <h3 className="text-xs font-serif font-bold text-slate-400 uppercase tracking-widest border-b border-white/5 pb-2">
        {title}
      </h3>
      <div className="w-full pt-2">
        {type === 'line' ? renderLineChart() : type === 'pie' ? renderPieChart() : renderBarChart()}
      </div>
    </div>
  );
}
