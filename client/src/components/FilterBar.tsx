import React from 'react';
import './FilterBar.css';

interface FilterBarProps {
    onCategoryChange: (category: string) => void;
    onSearchChange: (search: string) => void;
}

export const FilterBar: React.FC<FilterBarProps> = ({ onCategoryChange, onSearchChange }) => {
    return (
        <div className="filter-container">
            <div className="search-wrapper">
                <span className="search-icon">🔍</span>
                <input 
                    type="text" 
                    className="search-input"
                    placeholder="Busca lo que necesites..." 
                    onChange={(e) => onSearchChange(e.target.value)}
                />
            </div>
            
            <select 
                className="category-select"
                onChange={(e) => onCategoryChange(e.target.value)}
            >
                <option value="">Todas las categorías</option>
                <option value="electronics">Electrónica</option>
                <option value="clothing">Ropa</option>
                <option value="home">Hogar</option>
                <option value="sports">Deportes</option>
                <option value="beauty">Belleza</option>
            </select>
        </div>
    );
};
