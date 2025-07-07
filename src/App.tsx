import React from 'react';
import { BrowserRouter } from 'react-router-dom';
import './index.css';
import MainRouter from './routes/MainRouter';

const App: React.FC = () => {
  return (
      <BrowserRouter>
        <MainRouter />
      </BrowserRouter>
  );
};

export default App;
