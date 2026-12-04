import React from 'react';
import { motion } from 'framer-motion';
import { useRole } from '../context/RoleContext';

const ROLE_TABS = [
  { id: 'all',  label: 'All Work',            shortLabel: 'All Work',            count: 5 },
  { id: 'swe',  label: 'Full Stack & AI',     shortLabel: 'Full Stack & AI',     count: 3 },
  { id: 'data', label: 'Data Analytics & BI', shortLabel: 'Data Analytics & BI', count: 2 },
];

const RoleSwitcher = ({
  layoutId = 'activeRolePill',
  compact = false,
  showCounts = true,
}) => {
  const { role, setRole } = useRole();

  return (
    <div
      role="tablist"
      aria-label="Portfolio role perspective"
      style={{
        display: 'inline-flex',
        flexWrap: 'wrap',
        alignItems: 'center',
        gap: '4px',
        padding: compact ? '3px' : '4px',
        background: '#F0ECE6',
        border: '1px solid #DDD6CE',
      }}
    >
      {ROLE_TABS.map((tab) => {
        const isActive = role === tab.id;
        return (
          <button
            key={tab.id}
            type="button"
            role="tab"
            aria-selected={isActive}
            onClick={() => setRole(tab.id)}
            style={{
              position: 'relative',
              fontFamily: "'DM Mono', monospace",
              fontSize: compact ? '10px' : '11px',
              letterSpacing: '0.1em',
              textTransform: 'uppercase',
              color: isActive ? '#F8F5F1' : '#666666',
              background: 'transparent',
              border: 'none',
              padding: compact ? '6px 12px' : '10px 18px',
              cursor: 'pointer',
              display: 'inline-flex',
              alignItems: 'center',
              gap: '8px',
              transition: 'color 0.25s ease',
              zIndex: 1,
            }}
          >
            {isActive && (
              <motion.span
                layoutId={layoutId}
                transition={{ type: 'spring', stiffness: 420, damping: 34, mass: 0.8 }}
                style={{
                  position: 'absolute',
                  inset: 0,
                  background: '#111111',
                  zIndex: -1,
                }}
              />
            )}
            <span>{compact ? tab.shortLabel : tab.label}</span>
            {showCounts && (
              <span
                style={{
                  fontSize: '9px',
                  color: isActive ? '#E8C9B5' : '#999999',
                  transition: 'color 0.25s ease',
                }}
              >
                {String(tab.count).padStart(2, '0')}
              </span>
            )}
          </button>
        );
      })}
    </div>
  );
};

export default RoleSwitcher;
