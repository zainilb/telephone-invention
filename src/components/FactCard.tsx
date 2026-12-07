type FactCardProps = {
  heading: string
  value: string
}

// This TypeScript function has a number parameter and a number return value.
export function yearsSinceInvention(startYear: number): number {
  return new Date().getFullYear() - startYear
}

function FactCard({ heading, value }: FactCardProps) {
  return (
    <div className="fact-card">
      <strong>{value}</strong>
      <span>{heading}</span>
    </div>
  )
}

export default FactCard