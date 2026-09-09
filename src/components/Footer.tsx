import React from 'react'

export default function Footer(): JSX.Element {
  return (
    <footer className="footer">
      <div className="footer-inner">© {new Date().getFullYear()} Wolffyd Official</div>
    </footer>
  )
}
