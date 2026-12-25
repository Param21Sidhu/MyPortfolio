import styles from './cssModules/SectionHeading.module.css'

export default function SectionHeading({ label, children }) {
  return (
    <div className={styles.heading}>
      <span>{label}</span>
      <h2>{children}</h2>
    </div>
  )
}
