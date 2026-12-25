import { Smartphone } from 'lucide-react'
import { Donation, Probe, Rover, Stay } from './Diagrams'
import styles from './Projects.module.css'

function Collection() {
  return (
    <div className={styles.collection}>
      <span>cloots<span>.</span></span>
      <svg viewBox="0 0 320 216">
        <defs>
          <linearGradient id="fabric" x2="1" y2="1">
            <stop stopColor="#f6f1fe" /><stop offset="1" stopColor="#afa2d6" />
          </linearGradient>
        </defs>
        <path fill="#262036" d="M48 62 90 41l31 5 22 20-20 107-59 10-6-65-22 12-18-29z" />
        <path fill="#aca1c5" d="M214 35l51 12 40 47-26 24-18-15-8 77-91-13z" />
        <path fill="#e7dafd" d="M151 17q60-9 60 46l-17 27-82-18q-7-42 39-55" />
        <path fill="#817497" d="M130 53q27-35 63-11l-22 34z" />
        <path fill="url(#fabric)" d="m124 48 42 19 35-20 32 18q10 8 14 26l17 90-31 6-20-67 6 77H106l6-77-20 67-32-6 22-99q3-14 14-20z" />
        <path fill="#8e7bba" opacity=".32" d="M111 119l9-29-6 91 21-33h56l22 32-6-85 8 25 4 77H106z" />
        <path fill="none" stroke="#f1eafd" strokeWidth="2" d="m109 184 20-39h65l22 39M148 63l-3 43m33-43 3 51" />
        <text x="162" y="126" textAnchor="middle" fill="#504269" fontSize="14" fontWeight="800">cloots.</text>
      </svg>
    </div>
  )
}

function GameBoard() {
  return (
    <div className={styles.board}>
      {['X', 'O', 'X', 'O', 'X', '', 'X', '', 'O'].map((mark, index) => (
        <i key={index} data-mark={mark}>{mark}</i>
      ))}
    </div>
  )
}

function Chart() {
  return (
    <svg viewBox="0 0 230 135" className={styles.chart}>
      <rect width="230" height="135" fill="#fff" rx="14" />
      <text x="16" y="27" fontWeight="700" fill="#334383" fontSize="14">Joy Factor</text>
      <path d="M16 49h198M16 79h198M16 109h198" stroke="#e5e7fa"/>
      <path d="M16 98 49 73 82 89 115 54 148 67 181 44 214 36V115H16Z" fill="#efebff"/>
      <polyline points="16,98 49,73 82,89 115,54 148,67 181,44 214,36"
        stroke="#7459da" fill="none" strokeWidth="3" strokeLinejoin="round" />
    </svg>
  )
}

const artwork = {
  cloots: ['#493081', '#9581da', Collection],
  spinsense: ['#103743', '#297e83', Probe],
  'tic-tac-toe': ['#282054', '#6550b6', GameBoard],
  'blood-donation': ['#8c284e', '#ed686d', Donation],
  'hotel-booking': ['#785032', '#d69d5f', Stay],
  utrack: ['#274895', '#7897ea', Chart],
  rover: ['#12433f', '#459374', Rover],
}

export default function ProjectArt({ id }) {
  const [base, accent, Illustration] = artwork[id] ?? ['#272045', '#785acc', Smartphone]
  return (
    <div aria-hidden="true" className={styles.art} style={{ '--base': base, '--accent': accent }}>
      <Illustration size={92} strokeWidth={1.2} />
    </div>
  )
}
