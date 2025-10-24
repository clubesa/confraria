
import React from 'react';

export const LabyrinthIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 100 100"
    fill="none"
    stroke="currentColor"
    strokeWidth="4"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <path d="M50 50m-48 0a48 48 0 1 0 96 0a48 48 0 1 0 -96 0" />
    <path d="M50 50m-24 0a24 24 0 1 0 48 0a24 24 0 1 0 -48 0" />
    <path d="M50 2 L50 35" />
    <path d="M98 50 L65 50" />
    <path d="M50 98 L50 65" />
    <path d="M2 50 L35 50" />
    <path d="M50 50 C 50 50 60 40 50 26" />
    <path d="M50 50 C 50 50 40 40 26 50" />
    <path d="M50 50 C 50 50 40 60 50 74" />
    <path d="M50 50 C 50 50 60 60 74 50" />
  </svg>
);
