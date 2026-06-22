import React from 'react';

interface Props {
  children: React.ReactNode;
  fallbackTitle?: string;
}

interface State {
  hasError: boolean;
  error: Error | null;
}

export class ErrorBoundary extends React.Component<Props, State> {
  state: State = { hasError: false, error: null };

  static getDerivedStateFromError(error: Error): State {
    return { hasError: true, error };
  }

  render() {
    if (this.state.hasError) {
      return (
        <div
          className="flex flex-col items-center justify-center p-8 rounded-2xl text-center gap-3"
          style={{ background: '#fff5f5', border: '1px solid rgba(227,6,19,0.15)', minHeight: 200 }}
        >
          <div className="text-3xl">⚠</div>
          <div className="text-sm font-semibold" style={{ color: '#e30613' }}>
            {this.props.fallbackTitle ?? 'Bir şeyler ters gitti'}
          </div>
          <div className="text-xs" style={{ color: '#8e8e93' }}>
            {this.state.error?.message}
          </div>
          <button
            onClick={() => this.setState({ hasError: false, error: null })}
            className="mt-2 px-4 py-1.5 rounded-lg text-xs font-semibold text-white cursor-pointer"
            style={{ background: '#e30613' }}
          >
            Tekrar Dene
          </button>
        </div>
      );
    }
    return this.props.children;
  }
}
