import { Component } from 'react'

export class ErrorBoundary extends Component {
  constructor(props) {
    super(props)
    this.state = { error: null }
  }

  static getDerivedStateFromError(error) {
    return { error }
  }

  render() {
    if (this.state.error) {
      return (
        <div className="error-fallback">
          <p className="mono">SYSTEM FAULT</p>
          <p>{this.props.fallbackText || 'A fragment of the archive failed to load.'}</p>
          <button type="button" onClick={() => this.setState({ error: null })}>
            Retry fragment
          </button>
        </div>
      )
    }
    return this.props.children
  }
}
