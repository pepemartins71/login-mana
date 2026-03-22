/**
 * LeftColumn Component
 * Coluna esquerda com brand logo e hero content
 */

interface LeftColumnProps {
  headline: string | React.ReactNode
  description: string
}

export default function LeftColumn({ headline, description }: LeftColumnProps) {
  return (
    <section className="left-column" aria-label="Informações sobre o Maná">
      <div className="left-content">
        <div className="brand-logo">maná</div>
        <h1 className="hero-headline">{headline}</h1>
        <p className="hero-description">{description}</p>
        <div className="decorative-divider" aria-hidden="true"></div>
      </div>
    </section>
  )
}
