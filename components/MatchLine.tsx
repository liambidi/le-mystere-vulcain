import * as React from 'react';
import { Point } from '../types';

interface MatchLineProps {
  start: Point;
  end: Point;
  color?: string;
  isTemporary?: boolean;
}

export const MatchLine: React.FC<MatchLineProps> = ({ start, end, color = "#38bdf8", isTemporary = false }) => {
  // Calculate control points for a nice Bezier curve
  const midX = (start.x + end.x) / 2;
  
  // Cubic Bezier: Start -> Control1 -> Control2 -> End
  const path = `M ${start.x} ${start.y} C ${midX} ${start.y}, ${midX} ${end.y}, ${end.x} ${end.y}`;

  return (
    <g>
      {/* Outer Glow for "Neon" effect */}
      <path
        d={path}
        stroke={color}
        strokeWidth="6"
        fill="none"
        opacity="0.3"
        className="pointer-events-none blur-[4px]"
      />
      {/* Core Line */}
      <path
        d={path}
        stroke={color}
        strokeWidth="2.5"
        fill="none"
        strokeDasharray={isTemporary ? "6,4" : "none"}
        className="transition-all duration-300 ease-in-out pointer-events-none"
        strokeLinecap="round"
      >
        {!isTemporary && (
          <animate
            attributeName="stroke-dasharray"
            from="0, 1000"
            to="1000, 0"
            dur="0.8s"
            fill="freeze"
            calcMode="spline"
            keySplines="0.4 0 0.2 1"
          />
        )}
      </path>
    </g>
  );
};