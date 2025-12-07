import React from 'react'
import styles from '../About/About.module.css'

export default function About() {
  return <>
  <div className={styles.container}>
    <h1 style={{fontSize: '50px', fontWeight:'700'}}>
      ABOUT COMPONENT
    </h1>
    <div className={styles.divider}>
      <div className={styles.line}></div>
      <div className={styles.star}>★</div>
      <div className={styles.line}></div>
    </div>
    <div className={styles.textContent}>
      <div className={styles.column}>
        <p>
          Freelancer is a free bootstrap theme created by Route. The download includes 
          the complete source files including HTML, CSS, and JavaScript as well as 
          optional SASS stylesheets for easy customization.
        </p>
      </div>
      <div className={styles.column}>
        <p>
          Freelancer is a free bootstrap theme created by Route. The download includes 
          the complete source files including HTML, CSS, and JavaScript as well as 
          optional SASS stylesheets for easy customization.
        </p>
      </div>
    </div>
  </div>
  </>
}