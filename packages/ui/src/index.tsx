import * as React from 'react'
export const Button: React.FC<React.PropsWithChildren<{onClick?: ()=>void}>> = ({ children, onClick }) => (
  <button onClick={onClick} style={{padding: '8px 12px', borderRadius: 8, background: '#66D17A', color: '#0B0E11', fontWeight: 600}}>
    {children}
  </button>
)
