import React from 'react'
import image from '../../assets/g1.svg'
import styles from '../Home/Home.module.css'

export default function Home() {
  return <>
  <div className="container text-center mt-5">
    <img className={styles.img} src={image} alt="Home" />
    <div className={styles.containerContent}>
      <h1 style={{fontSize: '50px', fontWeight:'700'}}>start Framework</h1>
      <div className={styles.divider}>
        <div className={styles.line}></div>
        <div className={styles.star}>★</div>
        <div className={styles.line}></div>
      </div>
      <h6>Graphic Artist - Web Designer - Illustrator</h6>
    </div>
  </div>
  </>
}