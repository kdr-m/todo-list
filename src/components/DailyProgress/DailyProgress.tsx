import { useId } from 'react'

import { getProgressMessage } from '../../utils/progress'

import type { DailyProgressStats } from '../../utils/progress'

import styles from './DailyProgress.module.css'

interface DailyProgressProps {
  stats: DailyProgressStats
}

function DailyProgress({ stats }: DailyProgressProps) {
  const gradientId = useId()
  const titleId = useId()

  const { total, completed, remaining, percentage } = stats

  const message = getProgressMessage(stats)

  return (
    <section className={styles.card} aria-labelledby={titleId}>
      <div className={styles.main}>
        <div className={styles.content}>
          <span className={styles.eyebrow}>Сегодня</span>

          <h2 id={titleId} className={styles.title}>
            Твой прогресс
          </h2>

          <p className={styles.message}>{message}</p>
        </div>

        <div
          className={styles.progress}
          role="progressbar"
          aria-label="Выполнение задач на сегодня"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={percentage}
          aria-valuetext={
            total === 0 ? 'Нет запланированных задач' : `Выполнено ${completed} из ${total} задач`
          }
        >
          <svg className={styles.ring} viewBox="0 0 120 120" aria-hidden="true">
            <defs>
              <linearGradient id={gradientId} x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="var(--color-blue)" />

                <stop offset="55%" stopColor="var(--color-purple)" />

                <stop offset="100%" stopColor="#D98DB6" />
              </linearGradient>
            </defs>

            <circle className={styles.track} cx="60" cy="60" r="46" fill="none" strokeWidth="10" />

            <circle
              className={styles.indicator}
              cx="60"
              cy="60"
              r="46"
              fill="none"
              stroke={`url(#${gradientId})`}
              strokeWidth="10"
              strokeLinecap="round"
              pathLength="100"
              strokeDasharray="100"
              strokeDashoffset={100 - percentage}
              opacity={percentage === 0 ? 0 : 1}
              transform="rotate(-90 60 60)"
            />
          </svg>

          <span className={styles.percentage} aria-hidden="true">
            {percentage}%
          </span>
        </div>
      </div>

      <dl className={styles.stats}>
        <div className={styles.stat}>
          <dt className={styles.statLabel}>Всего</dt>

          <dd className={styles.statValue}>{total}</dd>
        </div>

        <div className={styles.stat}>
          <dt className={styles.statLabel}>Выполнено</dt>

          <dd className={`${styles.statValue} ${styles.completed}`}>{completed}</dd>
        </div>

        <div className={styles.stat}>
          <dt className={styles.statLabel}>Осталось</dt>

          <dd className={styles.statValue}>{remaining}</dd>
        </div>
      </dl>
    </section>
  )
}

export default DailyProgress
