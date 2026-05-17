
import { useState, useEffect } from 'react';
import './AnimatedBackground.css';

function AnimatedBackground({ imagePath }) {
  const [activeTiles, setActiveTiles] = useState(new Set());
  const [gridSize, setGridSize] = useState({ cols: 11, rows: 11 });

  useEffect(() => {
    const updateGrid = () => {
      const width = window.innerWidth;
      const height = window.innerHeight;
      
      const tileSize = 110;
      const cols = Math.ceil(width / tileSize);
      const rows = Math.ceil(height / tileSize);
      
      setGridSize({ cols, rows });
    };
    
    updateGrid();
    window.addEventListener('resize', updateGrid);
    return () => window.removeEventListener('resize', updateGrid);
  }, []);

  useEffect(() => {
    if (gridSize.cols === 0 || gridSize.rows === 0) return;
    
    const totalTiles = gridSize.cols * gridSize.rows;
    
    //функция активации случайного квадрата
    const activateRandomTile = () => {
      const randomIndex = Math.floor(Math.random() * totalTiles);
      
      setActiveTiles(prev => {
        const newSet = new Set(prev);
        newSet.add(randomIndex);
        return newSet;
      });
      
      setTimeout(() => {
        setActiveTiles(prev => {
          const newSet = new Set(prev);
          newSet.delete(randomIndex);
          return newSet;
        });
      }, 2000);
    };
    
    //показ несколько квадратов каждые 2000
    const interval = setInterval(() => {
      //одновременно активируем 3-5 квадратов
      const count = Math.floor(Math.random() * 5) + 3;
      for (let i = 0; i < count; i++) {
        setTimeout(() => activateRandomTile(), i * 50);
      }
    }, 2000);
    
    return () => clearInterval(interval);
  }, [gridSize]);

  const getTileStyle = (index) => {
    const col = index % gridSize.cols;
    const row = Math.floor(index / gridSize.cols);
    const isActive = activeTiles.has(index);
    
    return {
      left: `${col * (100 / gridSize.cols)}%`,
      top: `${row * (100 / gridSize.rows)}%`,
      width: `${100 / gridSize.cols}%`,
      height: `${100 / gridSize.rows}%`,
      backgroundImage: `url(${imagePath})`,
      backgroundSize: `${gridSize.cols * 100}% ${gridSize.rows * 100}%`,
      backgroundPosition: `${col * (100 / (gridSize.cols - 1))}% ${row * (100 / (gridSize.rows - 1))}%`,
      opacity: isActive ? 1 : 0,
      transform: isActive ? 'scale(1)' : 'scale(0.9)',
    };
  };

  return (
    <div className="animated-bg">
      {Array.from({ length: gridSize.cols * gridSize.rows }).map((_, index) => (
        <div
          key={index}
          className="bg-tile"
          style={getTileStyle(index)}
        />
      ))}
    </div>
  );
}

export default AnimatedBackground;