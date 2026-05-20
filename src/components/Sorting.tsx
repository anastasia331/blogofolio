import React from 'react'
import type { SortingProps } from '../types'


// компонент для сортировки и фильтрации новостей
function Sorting(props: SortingProps) {
  const {
    sortOrder,
    onSortChange,
    period,
    onPeriodChange,
    fromDate,
    toDate,
    onFromDateChange,
    onToDateChange,
  } = props

  return (
    <div style={{ display: 'flex', gap: '16px', marginBottom: '20px', flexWrap: 'wrap' }}>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '5px' }}>
        <label style={{ fontSize: '12px', color: '#8f8f8f', fontWeight: 'bold' }}>
          Сортировка
        </label>
        <select
          value={sortOrder}
          onChange={(e) => onSortChange(e.target.value)}
        >
          <option value='-published_at'>Сначала новые</option>
          <option value='published_at'>Сначала старые</option>
        </select>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '5px' }}>
        <label style={{ fontSize: '12px', color: '#8f8f8f', fontWeight: 'bold' }}>
          Период
        </label>
        <select
          value={period}
          onChange={(e) => onPeriodChange(e.target.value)}
        >
          <option value='all'>За все время</option>
          <option value='day'>За последний день</option>
          <option value='week'>За последнюю неделю</option>
          <option value='month'>За последний месяц</option>
          <option value='range'>Выбрать диапазон</option>
        </select>
      </div>

      {period === 'range' && (
        <>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '5px' }}>
            <label style={{ fontSize: '12px', color: '#8f8f8f', fontWeight: 'bold' }}>
              От
            </label>
            <input
              type='date'
              value={fromDate}
              onChange={(e) => onFromDateChange(e.target.value)}
            />
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '5px' }}>
            <label style={{ fontSize: '12px', color: '#8f8f8f', fontWeight: 'bold' }}>
              До
            </label>
            <input
              type='date'
              value={toDate}
              onChange={(e) => onToDateChange(e.target.value)}
            />
          </div>
        </>
      )}
    </div>
  )
}

export default Sorting
