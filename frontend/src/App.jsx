

import React from 'react';

import AppRoutes from './routes/AppRoutes';
import NetworkStatus from './components/common/NetworkStatus';
import ScrollToTop from './components/common/ScrollToTop';
import KeyboardShortcuts from './components/common/KeyboardShortcuts';
import KeyboardShortcutsHelp from './components/common/KeyboardShortcutsHelp';

import './App.css';

function App() {
 return (
     <>
      <NetworkStatus />
      <ScrollToTop />
      <KeyboardShortcuts />
      <KeyboardShortcutsHelp />
      <AppRoutes />
     </>
 );
}

export default App;
