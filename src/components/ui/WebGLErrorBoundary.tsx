import { Component, type ReactNode } from 'react';

interface WebGLErrorBoundaryProps {
  readonly fallback: ReactNode;
  readonly children: ReactNode;
}

interface WebGLErrorBoundaryState {
  readonly hasError: boolean;
}

export class WebGLErrorBoundary extends Component<
  WebGLErrorBoundaryProps,
  WebGLErrorBoundaryState
> {
  override state: WebGLErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(): WebGLErrorBoundaryState {
    return { hasError: true };
  }

  override render(): ReactNode {
    if (this.state.hasError) {
      return this.props.fallback;
    }
    return this.props.children;
  }
}
