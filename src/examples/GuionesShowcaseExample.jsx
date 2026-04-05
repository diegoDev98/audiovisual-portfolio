import React from 'react'
import GuionesShowcase from '../components/GuionesShowcase'

// Example usage of GuionesShowcase with different typewriter modes

const GuionesShowcaseExample = () => {
  return (
    <div>
      <h1>GuionesShowcase Examples</h1>
      
      {/* Default line-by-line typewriter */}
      <section>
        <h2>Default Line-by-Line Typewriter</h2>
        <GuionesShowcase />
      </section>
      
      {/* Character-by-character typewriter */}
      <section>
        <h2>Character-by-Character Typewriter</h2>
        <GuionesShowcase characterTypewriter={true} />
      </section>
      
      {/* Explicitly disabled character typewriter (same as default) */}
      <section>
        <h2>Explicitly Line-by-Line</h2>
        <GuionesShowcase characterTypewriter={false} />
      </section>
    </div>
  )
}

export default GuionesShowcaseExample
