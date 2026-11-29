import React from 'react';

// Routes
import { Navigate, Route, Routes } from 'design/router';

// Partials
import { MusicVisualiserProvider } from './context';
import { Group } from './group';
import { Home } from './home';

// Ki.CL loads it by this name, and mounts it wherever it likes.
const MusicVisualiser: React.FunctionComponent = () => {
  return (
    <MusicVisualiserProvider>
      <Routes>
        {Home}
        {Group}
        <Route path='*' element={<Navigate replace to='..' />} />
      </Routes>
    </MusicVisualiserProvider>
  );
};

export { MusicVisualiser };
