import { memo } from 'react'
import brestImg from '../../../assets/Brest.jpg'
import antsiranana from '../../../assets/Antsiranana.jpg'

export default memo(function HistoireDecor({ opacity = 1 }) {
  return (
    <div
      className="di-histdecor"
      aria-hidden="true"
      style={{ opacity, visibility: Number(opacity) === 0 ? 'hidden' : 'visible' }}
    >
      <figure className="di-floatimg di-floatimg--hist di-floatimg--hist-l">
        <img src={brestImg} alt="" loading="lazy" />
        <figcaption>Brest</figcaption>
      </figure>
      <figure className="di-floatimg di-floatimg--hist di-floatimg--hist-r">
        <img src={antsiranana} alt="" loading="lazy" />
        <figcaption>Diego-Suarez</figcaption>
      </figure>
    </div>
  )
})
