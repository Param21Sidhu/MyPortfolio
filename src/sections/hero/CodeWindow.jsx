import { Braces, Terminal } from 'lucide-react'
import { SiReact, SiJavascript } from 'react-icons/si'
import { profile } from '../../data/profile'
import styles from './cssModules/CodeWindow.module.css'

const fields = [
  ['name', profile.name],
  ['field', profile.field],
  ['location', profile.location],
  ['startup', profile.startup],
]

function CodeWindow() {
  return (
    <div className={styles.art} aria-hidden="true">
      <svg className={styles.orbits} viewBox="0 0 540 500">
        <g fill="none" stroke="currentColor" strokeOpacity=".32" strokeDasharray="4 6">
          <ellipse cx="270" cy="250" rx="250" ry="202" transform="rotate(-28 270 250)" />
          <ellipse cx="270" cy="250" rx="260" ry="195" transform="rotate(24 270 250)" />
        </g>
        <g fill="currentColor">
          <circle cx="309" cy="40" r="4" /><circle cx="370" cy="460" r="3" />
          <circle cx="16" cy="308" r="5" /><circle cx="510" cy="182" r="3" />
          <path d="M157 37q2 13 13 14-11 1-13 14-2-13-13-14 11-1 13-14M491 325q2 16 16 18-14 1-16 18-2-17-16-18 14-2 16-18M230 439q2 9 10 10-8 1-10 10-2-9-10-10 8-1 10-10"/>
        </g>
      </svg>
      <div className={styles.editor}>
        <div className={styles.titlebar}>
          <span className={styles.controls}><i /><i /><i /></span>
          <span>paramveer.js</span>
        </div>
        <pre><code>
          <span className={styles.keyword}>const</span>{' developer = {\n'}
          {fields.map(([key, value]) => (
            <span key={key}>
              {'  '}<span className={styles.property}>{key}</span>{': '}
              <span className={styles.string}>{JSON.stringify(value)}</span>{',\n'}
            </span>
          ))}
          {'};\n\n'}
          <span className={styles.fn}>build</span>{'(developer);'}
          <span className={styles.cursor} />
        </code></pre>
      </div>
      <span className={styles.react}><SiReact /></span>
      <span className={styles.js}><SiJavascript /></span>
      <span className={styles.terminal}><Terminal /></span>
      <span className={styles.braces}><Braces /></span>
    </div>
  )
}

export default CodeWindow
