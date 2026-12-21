import React from 'react';
import { createRoot } from 'react-dom/client';
import '../styles.css';
import './preview.css';
import { App } from './App';
const root = createRoot(document.getElementById('root')!);
if (new URLSearchParams(location.search).get('view') === 'motion') {
  void import('./MotionLab').then(({ MotionLab }) => root.render(<React.StrictMode><MotionLab /></React.StrictMode>));
} else root.render(<React.StrictMode><App /></React.StrictMode>);
