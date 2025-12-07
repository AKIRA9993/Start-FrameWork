import React, { useState } from 'react'
import woodenHouse from '../../assets/woodenHouse.png'
import cake from '../../assets/cake.png'
import tent from '../../assets/Tent.png'
import styles from '../Portfolio/Portfolio.module.css'

export default function Portfolio() {
  const [selectedImage, setSelectedImage] = useState(null);

  const images = [
    { src: woodenHouse, alt: "Wooden House" },
    { src: cake, alt: "Cake" },
    { src: tent, alt: "Tent" },
    { src: woodenHouse, alt: "Wooden House" },
    { src: cake, alt: "Cake" },
    { src: tent, alt: "Tent" }
  ];

  // Check if there's a selected image
  let modal = null;
  if (selectedImage !== null) {
    modal = (
      <div className={styles.modal} onClick={() => setSelectedImage(null)}>
        <div className={styles.modalContent} onClick={(e) => e.stopPropagation()}>
          <img src={selectedImage.src} alt={selectedImage.alt} />
        </div>
      </div>
    );
  }

  return <>
  <div className={styles.container}>
    <h1>PORTFOLIO COMPONENT</h1>
    <div className={styles.divider}>
      <div className={styles.line}></div>
      <div className={styles.star}>★</div>
      <div className={styles.line}></div>
    </div>
    
    <div className={styles.grid}>
      {images.map((image, index) => (
        <div 
          key={index}
          className={styles.imageCard}
          onClick={() => setSelectedImage(image)}
        >
          <img src={image.src} alt={image.alt}/>
        </div>
      ))}
    </div>
  </div>

  {modal}
  </>
}