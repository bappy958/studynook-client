import { Component } from 'react';

class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null, errorInfo: null };
  }

  static getDerivedStateFromError(error) {
    // Update state so the next render will show the fallback UI
    return { hasError: true, error: error, errorInfo: null };
  }

  componentDidCatch(error, errorInfo) {
    // Log error to console (you could send to an error reporting service)
    console.error('Error caught by ErrorBoundary:', error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return this.props.children; // Still render children to avoid breaking layout
      // You could return a fallback UI instead:
      // <div className="error-fallback">
      //   <h3>Something went wrong.</h3>
      //   <p>Please try again.</p>
      // </div>
    }
    return this.props.children;
  }
}

export { ErrorBoundary };
