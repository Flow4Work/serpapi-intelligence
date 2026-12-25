'use client';

import type { CSSProperties } from 'react';
import { useApp } from './context';
import overview from './home-profit-style.module.css';
import styles from './emerging-demand.module.css';
import trends from '../../public/data/developer-trends.json';

const { fields, source, sourceUrl, window: period } = trends;
const maxValue = Math.max(1, ...fields.flatMap(({ prev, last }) => [prev, last]));

function formatGrowth(growth: number) {
 return `${growth >= 0 ? '+' : ''}${growth.toFixed(Math.abs(growth) >= 10 ? 0 : 1)}%`;
}

export function EmergingDemand() {
 const { lang } = useApp();
 const ko = lang === 'ko';
 const earlier = ko ? '직전 30일' : 'Previous 30 days';
 const recent = ko ? '최근 30일' : 'Last 30 days';

 return (
  <section className={`${overview.card} ${styles.card}`} data-emerging-demand data-growth-summary>
   <header className={styles.header}>
    <div className={`${overview.head} ${styles.heading}`}>
     <h2 id="emerging-demand-heading">{ko ? '떠오르는 한국 AI 개발 수요' : 'Emerging Korean AI Development Demand'}</h2>
    </div>
    <div className={`${overview.summaryMeta} ${styles.source}`}>
     <a className={overview.summarySource} href={sourceUrl} target="_blank" rel="noreferrer">{source}</a>
     <time className={overview.period} dateTime={period.last[1].slice(0, 7)}>{period.last[1].slice(0, 7).replace('-', '.')}</time>
    </div>
    <div className={styles.legend}>
     <span className={styles.earlier}>{ko ? earlier : 'Prior 30d'}</span>
     <span className={styles.recent}>{ko ? recent : 'Last 30d'}</span>
    </div>
   </header>
   <figure className={styles.chart} aria-labelledby="emerging-demand-heading" style={{ '--chart-columns': fields.length } as CSSProperties}>
    <div className={styles.plot} aria-hidden="true">
     {fields.map(field => (
      <div className={styles.pair} key={field.id}>
       {([
        { value: field.prev, color: styles.earlier, label: earlier },
        { value: field.last, color: styles.recent, label: recent },
       ]).map(({ value, color, label }) => (
        <div
         key={label}
         className={`${styles.bar} ${color}`}
         title={`${ko ? field.ko : field.en} · ${label}: ${value}`}
         style={{ height: `max(2px, ${value / maxValue * 100}%)` }}
        >
         <span>{value}</span>
        </div>
       ))}
      </div>
     ))}
    </div>
    <ul className={styles.labels} role="list">
     {fields.map(field => {
      const growth = field.breakout || field.growth === null ? (ko ? '신규' : 'New') : formatGrowth(field.growth);
      const name = ko ? field.ko : field.en;
      const shortName = ko ? field.shortKo : field.shortEn;

      return (
       <li key={field.id} aria-label={`${name}, ${earlier}: ${field.prev}, ${recent}: ${field.last}, ${growth}`}>
        <span className={styles.category} title={name}>{shortName ?? name}</span>
        <span className={styles.change}>{growth}</span>
       </li>
      );
     })}
    </ul>
   </figure>
  </section>
 );
}
