import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import './App.css';
import DocumentBrowser from './components/DocumentBrowser';
import DocumentViewer from './components/DocumentViewer';

function App() {
  return (
    <Router>
      <div className="App">
        <header className="App-header">
          <h1>Document Store</h1>
        </header>
        <main className="App-content">
          <Routes>
            <Route path="/" element={<DocumentBrowser />} />
            <Route path="/docs/*" element={<DocumentViewer />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;
