import { useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'

const EASE = [0.22, 1, 0.36, 1]

/**
 * One chapter of the homepage: a numbered heading and its content. Both rise into place
 * the first time they scroll into view. The reveal only moves and fades the content, so
 * it never changes the page height that the 3D scroll timeline measures.
 */
export function Chapter({ id, number, kicker, title, lede, layout = 'stack', className = '', children }) {
  const prefersReducedMotion = useReducedMotion()
  const [isRevealed, setIsRevealed] = useState(false)
  const offset = prefersReducedMotion ? 0 : 28

  return (
    <section
      id={id}
      className={`chapter chapter--${layout} ${isRevealed ? 'is-revealed' : ''} ${className}`.trim()}
      aria-labelledby={`${id}-title`}
    >
      <div className="chapter-inner">
        <motion.header
          className="chapter-head"
          initial={{ opacity: 0, y: offset }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.75, ease: EASE }}
          onViewportEnter={() => setIsRevealed(true)}
        >
          <div className="chapter-mark">
            <span className="chapter-no" aria-hidden="true">{number}</span>
            <span className="chapter-kicker">{kicker}</span>
          </div>
          <motion.h2
            id={`${id}-title`}
            className="chapter-title"
            initial={prefersReducedMotion ? false : { opacity: 0, y: 18, clipPath: 'inset(0 0 100% 0)' }}
            whileInView={{ opacity: 1, y: 0, clipPath: 'inset(0 0 0% 0)' }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.85, ease: EASE, delay: prefersReducedMotion ? 0 : 0.08 }}
          >
            {title}
          </motion.h2>
          {lede && (
            <motion.p
              className="chapter-lede"
              initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.75, ease: EASE, delay: prefersReducedMotion ? 0 : 0.16 }}
            >
              {lede}
            </motion.p>
          )}
        </motion.header>

        <motion.div
          className="chapter-body"
          initial={{ opacity: 0, y: offset }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.9, ease: EASE, delay: prefersReducedMotion ? 0 : 0.14 }}
        >
          {children}
        </motion.div>
      </div>
    </section>
  )
}
