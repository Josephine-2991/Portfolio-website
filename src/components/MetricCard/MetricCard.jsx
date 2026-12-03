import React from 'react'

function MetricCard({metricText, metricsYears}) {

   
  return (
    <div>
        <p className="font-display font-bold text-3xl text-zinc-900 dark:text-white">{metricText}</p>
        <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-1">{metricsYears}</p>
    </div>
  )
}

export default MetricCard