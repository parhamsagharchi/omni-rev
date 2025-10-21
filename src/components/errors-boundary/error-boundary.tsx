import type { ErrorInfo, ReactNode } from 'react';
import { Component } from 'react';

import InternalError from '@/pages/errors/internal-error';

type ErrorBoundaryProps = {
  children: ReactNode;
  errorMessage?: string;
};

type State = {
  hasError: boolean;
};

class ErrorBoundary extends Component<ErrorBoundaryProps, State> {
  public state: State = {
    hasError: false,
  };

  constructor(props: ErrorBoundaryProps) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error(error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return <InternalError />;
    }

    return this.props.children;
  }
}

export { ErrorBoundary };
