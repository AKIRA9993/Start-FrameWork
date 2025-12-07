import React from 'react'
import styles from '../Contact/Contact.module.css'

export default function Contact() {
  return <>
    <div className={styles.container}>
      <h1>CONTACT SECTION</h1>
      <div className={styles.divider}>
        <div className={styles.line}></div>
        <div className={styles.star}>★</div>
        <div className={styles.line}></div>
      </div>

      <div className={styles.formContainer}>
        <input 
          type="text" 
          placeholder="userName" 
          className={styles.input}
        />
        <input 
          type="text" 
          placeholder="userAge" 
          className={styles.input}
        />
        <input 
          type="email" 
          placeholder="userEmail" 
          className={styles.input}
        />
        <input 
          type="password" 
          placeholder="userPassword" 
          className={styles.input}
        />
        <button className={styles.submitBtn}>send Message</button>
      </div>
    </div>
  </>
}