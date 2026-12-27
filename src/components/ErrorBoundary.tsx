import { Component, type ErrorInfo, type ReactNode } from 'react';

interface Props {
  children: ReactNode;
}

interface State {
  hasError: boolean;
  message: string;
}

export class ErrorBoundary extends Component<Props, State> {
  state: State = {
    hasError: false,
    message: '',
  };

  static getDerivedStateFromError(error: Error): State {
    return {
      hasError: true,
      message: error?.message || 'An unexpected error occurred.',
    };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error('Application Error:', error, info);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-[#faf9f6] flex items-center justify-center p-6">
          <div className="max-w-lg w-full bg-white border border-[#e5e2dc] rounded-xl p-8">
            <p className="font-mono text-xs uppercase tracking-widest text-[#b91c1c] mb-2">
              BuzyIndia Desk Notice
            </p>
            <h1 className="font-serif text-2xl font-bold text-[#141413] mb-3">
              Unable to load this view
            </h1>
            <p className="text-sm text-[#52524e] leading-relaxed mb-6 break-words">
              {this.state.message}
            </p>
            <button
              type="button"
              onClick={() => {
                this.setState({ hasError: false, message: '' });
                window.location.href = '/';
              }}
              className="px-5 py-2.5 bg-[#1e3a8a] text-white text-sm font-semibold rounded-lg hover:bg-[#172e6d] transition-colors cursor-pointer"
            >
              Return to Front Page
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
