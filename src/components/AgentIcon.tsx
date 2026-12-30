import React from 'react';
import { AGENTS } from '../data/accordeeData';

interface AgentIconProps {
  agentId?: string;
  fills?: string[];
  size?: number;
  className?: string;
}

export const AgentIcon: React.FC<AgentIconProps> = ({
  agentId = 'rune',
  fills,
  size = 16,
  className = '',
}) => {
  const agent = AGENTS.find((a) => a.id === agentId) ?? AGENTS[0];
  const palette = fills ?? agent.fills;

  return (
    <svg
      viewBox="0 0 16 16"
      width={size}
      height={size}
      aria-hidden="true"
      className={`shrink-0 ${className}`}
    >
      {palette.map((color, idx) => (
        <ellipse
          key={idx}
          cx="8"
          cy="3.6"
          rx="1.55"
          ry="2.6"
          fill={color}
          transform={`rotate(${idx * 45} 8 8)`}
        />
      ))}
    </svg>
  );
};

export const FusionOrb: React.FC<{ size?: 'sm' | 'md' }> = ({ size = 'md' }) => {
  const dim = size === 'sm' ? 'h-4 w-4' : 'h-[18px] w-[18px]';
  return (
    <span className="inline-flex items-center -space-x-1.5" aria-hidden="true">
      <span className={`${dim} rounded-full border border-white/80 dark:border-black/40 ac-fusion-orb`} style={{ transform: 'rotate(0deg)' }} />
      <span className={`${dim} rounded-full border border-white/80 dark:border-black/40 ac-fusion-orb opacity-90`} style={{ transform: 'rotate(110deg)' }} />
      <span className={`${dim} rounded-full border border-white/80 dark:border-black/40 ac-fusion-orb opacity-85`} style={{ transform: 'rotate(220deg)' }} />
    </span>
  );
};

export const SoftMeshAvatar: React.FC<{
  colors: string;
  size?: number;
  className?: string;
  title?: string;
}> = ({ colors, size = 22, className = '', title }) => (
  <span
    title={title}
    className={`inline-block shrink-0 rounded-full ring-1 ring-black/10 dark:ring-white/15 ${className}`}
    style={{
      width: size,
      height: size,
      background: colors,
    }}
  />
);
