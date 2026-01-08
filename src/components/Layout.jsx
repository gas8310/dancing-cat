import React from 'react'

export default function Layout({ children }) {
  return (
    <div className="layout-container">
      <main className="layout-main">
        {children}
      </main>
    </div>
  )
}

/* Inline styles for layout */
const styles = `
.layout-container {
  width: 100%;
  height: 100%;
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 100vh;
  padding: 2rem 1rem;
}

.layout-main {
  text-align: center;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 2rem;
}

.layout-main h1 {
  font-size: 2.5rem;
  color: white;
  text-shadow: 2px 2px 4px rgba(0, 0, 0, 0.3);
  margin-bottom: 1rem;
}

@media (max-width: 768px) {
  .layout-main h1 {
    font-size: 1.8rem;
  }
}
`

// Inject styles if not already present
if (typeof document !== 'undefined' && !document.getElementById('layout-styles')) {
  const styleSheet = document.createElement('style')
  styleSheet.id = 'layout-styles'
  styleSheet.textContent = styles
  document.head.appendChild(styleSheet)
}
