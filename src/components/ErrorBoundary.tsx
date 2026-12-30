import { Component, type ErrorInfo, type ReactNode } from 'react';

interface Props {
  children: ReactNode;
}

interface State {
  hasError: boolean;
  message: string;
}

export class ErrorBoundary extends Component<Props, State> {
  public state: State = {
    hasError: false,
    message: '',
  };

  public static getDerivedStateFromError(error: Error): State {
    return {
      hasError: true,
      message: error?.message || 'An unexpected error occurred.',
    };
  }

  public componentDidCatch(error: Error, errorInfo: ErrorInfo): void {
    console.error('Application error boundary caught:', error, errorInfo);
  }

  public render(): ReactNode {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-[#FAFBF9] flex items-center justify-center px-6">
          <div className="max-w-md w-full bg-white border border-[#D6E0D5] p-8 text-center">
            <p className="text-xs uppercase tracking-[0.16em] text-[#495E51] mb-2">
              SONDORJO EXCLUSIVE STORE
            </p>
            <h1 className="font-serif text-3xl font-semibold text-[#0D2B1B] mb-3">
              কিছু একটা সমস্যা হয়েছে
            </h1>
            <p className="text-sm text-[#495E51] leading-relaxed mb-6">
              এই পেজটি লোড করতে সাময়িক সমস্যা হচ্ছে। অনুগ্রহ করে আবার চেষ্টা করতে পেজটি রিলোড করুন।
            </p>
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="px-6 py-2.5 bg-brand-gradient bg-brand-gradient-hover text-white text-sm font-medium transition-opacity cursor-pointer"
            >
              Reload Store
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
