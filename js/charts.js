/* ==========================================================================
   Dependency-Free Crisp SVG Charting Helpers (Qlik-style Analytics)
   ========================================================================== */

window.ORHCharts = {
  /**
   * Renders a horizontal bar chart comparing CAHs on a metric.
   */
  horizontalBar(container, items, opts = {}) {
    const {
      unit = '%',
      maxVal = 100,
      benchmark = null,
      benchmarkLabel = 'Target',
      color = '#00717B',
      highlightColor = '#f78e1e',
      formatVal = (v) => `${v}${unit}`
    } = opts;

    if (!items.length) {
      container.innerHTML = '<p class="text-sm text-muted">No matching data for current filters.</p>';
      return;
    }

    const rowH = 34;
    const labelW = 195;
    const chartW = 340;
    const rightPad = 58;
    const width = labelW + chartW + rightPad;
    const height = items.length * rowH + 34;

    const benchX = benchmark !== null ? labelW + (Math.min(benchmark, maxVal) / maxVal) * chartW : null;

    const rows = items.map((d, idx) => {
      const y = idx * rowH + 10;
      const barW = Math.max(2, (Math.min(d.value, maxVal) / maxVal) * chartW);
      const fill = d.highlight ? highlightColor : (d.color || color);
      const shortLabel = d.label.length > 26 ? d.label.slice(0, 25) + '…' : d.label;

      return `
        <g>
          <text x="${labelW - 10}" y="${y + 15}" text-anchor="end" font-size="12" fill="#112336" font-weight="${d.highlight ? '700' : '500'}">
            ${shortLabel}
          </text>
          <rect x="${labelW}" y="${y + 3}" width="${chartW}" height="18" rx="4" fill="#edf0f2"></rect>
          <rect x="${labelW}" y="${y + 3}" width="${barW.toFixed(1)}" height="18" rx="4" fill="${fill}">
            <title>${d.label}: ${formatVal(d.value)}</title>
          </rect>
          <text x="${labelW + barW + 7}" y="${y + 16}" font-size="11.5" font-weight="700" fill="#112336">
            ${formatVal(d.value)}
          </text>
        </g>
      `;
    }).join('');

    const benchSvg = benchX !== null ? `
      <line x1="${benchX.toFixed(1)}" y1="4" x2="${benchX.toFixed(1)}" y2="${height - 20}" stroke="#E27908" stroke-width="2" stroke-dasharray="4 3"></line>
      <text x="${benchX.toFixed(1)}" y="${height - 5}" text-anchor="middle" font-size="10.5" font-weight="700" fill="#E27908">${benchmarkLabel}: ${formatVal(benchmark)}</text>
    ` : '';

    container.innerHTML = `
      <svg viewBox="0 0 ${width} ${height}" width="100%" role="img" aria-label="Horizontal bar chart" style="display:block;max-width:100%;height:auto;">
        ${rows}
        ${benchSvg}
      </svg>
    `;
  },

  /**
   * Renders a donut chart showing distribution (e.g., by Region or Performance Tier).
   */
  donut(container, segments, centerTitle = '', centerSub = '') {
    const total = segments.reduce((s, seg) => s + seg.value, 0) || 1;
    const size = 210;
    const cx = size / 2;
    const cy = size / 2;
    const r = 74;
    const circ = 2 * Math.PI * r;

    let offset = 0;
    const arcs = segments.map((seg) => {
      const frac = seg.value / total;
      const dash = frac * circ;
      const arc = `
        <circle cx="${cx}" cy="${cy}" r="${r}" fill="none"
          stroke="${seg.color}" stroke-width="28"
          stroke-dasharray="${dash.toFixed(2)} ${(circ - dash).toFixed(2)}"
          stroke-dashoffset="${(-offset).toFixed(2)}"
          transform="rotate(-90 ${cx} ${cy})">
          <title>${seg.label}: ${seg.value} (${Math.round(frac * 100)}%)</title>
        </circle>
      `;
      offset += dash;
      return arc;
    }).join('');

    const legend = segments.map((seg) => `
      <div class="legend-item">
        <span class="legend-swatch" style="background:${seg.color};"></span>
        <span>${seg.label} (<strong>${seg.value}</strong>)</span>
      </div>
    `).join('');

    container.innerHTML = `
      <div style="display:flex;flex-direction:column;align-items:center;">
        <svg viewBox="0 0 ${size} ${size}" width="190" height="190" role="img" aria-label="Distribution donut chart">
          <circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="#edf0f2" stroke-width="28"></circle>
          ${arcs}
          <text x="${cx}" y="${cy - 4}" text-anchor="middle" font-size="24" font-weight="800" fill="#112336">${centerTitle}</text>
          <text x="${cx}" y="${cy + 16}" text-anchor="middle" font-size="11" font-weight="600" fill="#5a5c5f">${centerSub}</text>
        </svg>
        <div class="chart-legend" style="justify-content:center;">${legend}</div>
      </div>
    `;
  },

  /**
   * Renders a clean quarterly trend line chart for a hospital's private portal.
   */
  trendLine(container, labels, values, benchmarkVal = 95) {
    const w = 460;
    const h = 190;
    const padL = 42;
    const padR = 24;
    const padT = 20;
    const padB = 34;
    const plotW = w - padL - padR;
    const plotH = h - padT - padB;
    const minY = Math.min(...values, benchmarkVal) - 4;
    const maxY = 100;

    const xAt = (i) => padL + (i / Math.max(1, labels.length - 1)) * plotW;
    const yAt = (v) => padT + ((maxY - v) / (maxY - minY)) * plotH;

    const pts = values.map((v, i) => `${xAt(i).toFixed(1)},${yAt(v).toFixed(1)}`).join(' ');
    const areaPts = `${xAt(0).toFixed(1)},${(padT + plotH).toFixed(1)} ${pts} ${xAt(values.length - 1).toFixed(1)},${(padT + plotH).toFixed(1)}`;
    const benchY = yAt(benchmarkVal);

    const gridLines = [0, 0.5, 1].map((t) => {
      const val = Math.round(minY + t * (maxY - minY));
      const y = yAt(val);
      return `
        <line x1="${padL}" y1="${y}" x2="${w - padR}" y2="${y}" stroke="#e3e6e9" stroke-width="1"></line>
        <text x="${padL - 8}" y="${y + 4}" text-anchor="end" font-size="10.5" fill="#5a5c5f">${val}%</text>
      `;
    }).join('');

    const dots = values.map((v, i) => `
      <circle cx="${xAt(i).toFixed(1)}" cy="${yAt(v).toFixed(1)}" r="5" fill="#112336" stroke="#FFCF01" stroke-width="2">
        <title>${labels[i]}: ${v}%</title>
      </circle>
      <text x="${xAt(i).toFixed(1)}" y="${(yAt(v) - 10).toFixed(1)}" text-anchor="middle" font-size="11" font-weight="700" fill="#112336">${v}%</text>
      <text x="${xAt(i).toFixed(1)}" y="${h - 10}" text-anchor="middle" font-size="11" font-weight="600" fill="#5a5c5f">${labels[i]}</text>
    `).join('');

    container.innerHTML = `
      <svg viewBox="0 0 ${w} ${h}" width="100%" role="img" aria-label="Quarterly EDTC trend chart" style="display:block;max-width:100%;height:auto;">
        ${gridLines}
        <line x1="${padL}" y1="${benchY.toFixed(1)}" x2="${w - padR}" y2="${benchY.toFixed(1)}" stroke="#f78e1e" stroke-width="2" stroke-dasharray="5 4"></line>
        <text x="${w - padR}" y="${(benchY - 5).toFixed(1)}" text-anchor="end" font-size="10" font-weight="700" fill="#E27908">Target ${benchmarkVal}%</text>
        <polygon points="${areaPts}" fill="rgba(0, 160, 175, 0.14)"></polygon>
        <polyline points="${pts}" fill="none" stroke="#00717B" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"></polyline>
        ${dots}
      </svg>
    `;
  }
};
