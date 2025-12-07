import React from 'react'
import styles from './Footer.module.css'

export default function Footer() {
  return <>
    <footer className={styles.footer}>
      <div className={styles.footerContent}>
        <div className={styles.footerSection}>
          <h3>LOCATION</h3>
          <p>2215 John Daniel Drive</p>
          <p>Clark, MO 65243</p>
        </div>

        <div className={styles.footerSection}>
          <h3>AROUND THE WEB</h3>
          <div className={styles.socialIcons}>
            <a href="#" className={styles.socialIcon}>
              <i className="fa-brands fa-facebook-f"></i>
            </a>
            <a href="#" className={styles.socialIcon}>
              <i className="fa-brands fa-twitter"></i>
            </a>
            <a href="#" className={styles.socialIcon}>
              <i className="fa-brands fa-linkedin-in"></i>
            </a>
            <a href="#" className={styles.socialIcon}>
              <i className="fa-brands fa-dribbble"></i>
            </a>
          </div>
        </div>

        <div className={styles.footerSection}>
          <h3>ABOUT FREELANCER</h3>
          <p>Freelance is a free to use, licensed Bootstrap theme created by Route</p>
        </div>
      </div>

      <div className={styles.footerBottom}>
        <p>Copyright © Akira 2021</p>
      </div>
    </footer>
</>
}