import React, { useState, useEffect } from 'react';
import FilterCafes from './FilterCafes';

export default function CafesTable() {
 return (
  <div className="cafesTable">
   <FilterCafes />
   <ul className="cardsList">
    <li>1</li>
   </ul>
  </div>
 );
}