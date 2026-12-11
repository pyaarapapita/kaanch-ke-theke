import React, { useState, useCallback, useEffect } from 'react'
import { ThekaLantern } from './ThekaLantern'
import { HandwrittenReceiptModal } from './HandwrittenReceiptModal'
import TearTicket from '../bits/TearTicket/TearTicket'

// Lets the stub finish falling before the receipt opens over it.
const OPEN_AFTER_TEAR_MS = 260

/**
 * The things left on the counter: a brass lantern whose flame also lights the 3D room
 * (through data-lantern-level on <html>), the night's receipt, and a matchbox.
 */
export const ThekaCounter = React.memo(function ThekaCounter() {
  const [isReceiptOpen, setIsReceiptOpen] = useState(false)
  const [isStubTorn, setIsStubTorn] = useState(false)
  const [lanternBrightness, setLanternBrightness] = useState('medium')

  const handleOpenReceipt = useCallback(() => {
    setIsReceiptOpen(true)
  }, [])

  // Tearing the stub off the chit is the way in. The ticket is whole again once the
  // receipt is put away, so it can be torn every visit.
  const handleTear = useCallback(() => {
    setIsStubTorn(true)
    window.setTimeout(() => setIsReceiptOpen(true), OPEN_AFTER_TEAR_MS)
  }, [])

  const handleCloseReceipt = useCallback(() => {
    setIsReceiptOpen(false)
    setIsStubTorn(false)
  }, [])

  useEffect(() => {
    document.documentElement.setAttribute('data-lantern-level', lanternBrightness)
    return () => {
      document.documentElement.removeAttribute('data-lantern-level')
    }
  }, [lanternBrightness])

  return (
    <div className={`counter-desk lantern-ambient-${lanternBrightness}`}>
      <div className="counter-desk-glow" aria-hidden="true" />

      <div className="counter-desk-items">
        <div className="counter-lantern">
          <ThekaLantern onFlameChange={setLanternBrightness} />
        </div>

        <div className="counter-papers">
          <TearTicket
            className="desk-chit"
            torn={isStubTorn}
            onTear={handleTear}
            width={270}
            height={150}
            stubSize={62}
            radius={6}
            holes={9}
            holeSize={5}
            notch={4}
            roughness={1.2}
            rotate={-2}
            tiltMax={5}
            parallax={2}
            background="#F3E6CA"
            stubBackground="#E9D6B1"
            color="#2A1A0E"
            borderColor="#B08B57"
            recenter={false}
            ariaLabel="पर्ची का कोना फाड़कर पूरी पर्ची पढ़ें"
            stub={
              <span className="desk-chit-stub">
                <span className="desk-chit-stub-no">№ 1990</span>
                <span className="desk-chit-stub-cta">फाड़ें</span>
              </span>
            }
          >
            <span className="desk-chit-body">
              <span className="receipt-paper-header">
                <span className="receipt-mini-stamp">प्रमाणित</span>
                <strong className="receipt-mini-title">काँच के ठेके • पर्ची</strong>
              </span>
              <span className="receipt-mini-quote">
                “2 घूँट पुराने नग़मे, भरपूर यादों का सुरूर...”
              </span>
            </span>
          </TearTicket>
          {/* Tapping is not tearing, and not everyone will find the stub: a plain way in. */}
          <button
            type="button"
            className="text-link desk-chit-read"
            onClick={handleOpenReceipt}
            aria-haspopup="dialog"
          >
            पूरी पर्ची पढ़ें →
          </button>

          <div className="desk-vintage-matchbox" aria-hidden="true">
            <span className="matchbox-star">★</span>
            <span>महफ़िल माचिस • 1990</span>
            <span className="matchbox-star">★</span>
          </div>
        </div>
      </div>

      <div className="counter-desk-ledge" aria-hidden="true" />
      <p className="counter-desk-hint">लालटेन छूकर लौ बदलिए — कमरे की रौशनी साथ बदलेगी।</p>

      <HandwrittenReceiptModal
        isOpen={isReceiptOpen}
        onClose={handleCloseReceipt}
      />
    </div>
  )
})
