import React from 'react'
import Link from 'next/link'
import styles from './Footer.module.scss'

const Footer: React.FC = () => {
    return (
        <div className={styles.container}>
            <footer className={styles.footer}>
                <div className={styles.socialLinks}>
                    <Link className={styles.link} href="https://www.linkedin.com/in/christopher-l-ruckman/" target="_blank">
                        <i className="fa-brands fa-linkedin"></i>LinkedIn
                    </Link>
                    <Link className={styles.link} href="https://github.com/cruckman900" target="_blank">
                        <i className="fa-brands fa-github"></i>GitHub
                    </Link>
                    <Link className={styles.link} href="/contact">
                        <i className="fa-solid fa-envelope"></i>Contact
                    </Link>
                </div>
                <div className={styles.footerText}>
                    <i className="fa-solid fa-copyright"></i>{new Date().getFullYear()} LinearDescent &mdash; All rights reserved.
                </div>
            </footer>
        </div>
    )
}

export default Footer
