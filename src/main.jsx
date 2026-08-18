import React, { Component } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import App from './App';
import './index.css';
// Shows a useful message if a browser-side error occurs instead of a blank page.
class AppErrorBoundary extends Component {
  constructor(props) { super(props); this.state = { error: null }; }
  static getDerivedStateFromError(error) { return { error }; }
  render() {
    if (this.state.error) return <main className="startup-error"><h1>SymDiaThe could not start</h1><p>{this.state.error.message}</p><p>Refresh once. If this message remains, share it with the developer.</p></main>;
    return this.props.children;
  }
}
createRoot(document.getElementById('root')).render(<AppErrorBoundary><BrowserRouter><App /></BrowserRouter></AppErrorBoundary>);
