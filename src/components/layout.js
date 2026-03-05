import * as React from 'react'
import { Link } from 'gatsby'
import {
  container,
  nav,
  navBrand,
  navLinks,
  navLinkItem,
  navLinkText,
  main,
  heading,
} from './layout.module.css'

const Layout = ({ pageTitle, children }) => {
  return (
    <div className={container}>
      <nav className={nav}>
        <Link to="/" className={navBrand}>
          🏒 <span>JT</span> Hockey
        </Link>
        <ul className={navLinks}>
          <li className={navLinkItem}>
            <Link to="/" className={navLinkText} activeClassName="navLinkActive">
              Home
            </Link>
          </li>
          <li className={navLinkItem}>
            <Link to="/about" className={navLinkText} activeClassName="navLinkActive">
              About
            </Link>
          </li>
          <li className={navLinkItem}>
            <Link to="/hockey" className={navLinkText} activeClassName="navLinkActive">
              Hockey
            </Link>
          </li>
        </ul>
      </nav>
      <main className={main}>
        <h1 className={heading}>{pageTitle}</h1>
        {children}
      </main>
    </div>
  )
}

export default Layout
