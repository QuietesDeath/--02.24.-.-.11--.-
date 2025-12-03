import React from 'react';

const stations = [
  { name: 'Все', code: 'All' },
  { name: 'Арбатская', code: 'Arbat' },
  { name: 'Александровский сад', code: 'Alexanders Garden' },
  { name: 'Московская', code: 'Moscow' },
  { name: 'Парк Культуры', code: 'Culture' }, // может не быть в данных — оставляем, как в ТЗ
  { name: 'Театральная', code: 'Theatr' },   // ← здесь "Theatr", как в фикстурах!
];

export default function FilterCafes({ selectedSubway, onSubwayChange }) {
  return (
    <div className="controls">
      <select
        name="subway"
        id="subway"
        value={selectedSubway}
        onChange={(e) => onSubwayChange(e.target.value)}
      >
        {stations.map((station) => (
          <option key={station.code} value={station.code}>
            {station.name}
          </option>
        ))}
      </select>
    </div>
  );
}