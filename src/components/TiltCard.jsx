import { useTilt } from '../hooks/useTilt'

export default function TiltCard({
  children,
  className = '',
  intensity = 10,
  as: Tag = 'div',
}) {
  const ref = useTilt(intensity)

  return (
    <Tag ref={ref} className={`card-3d ${className}`}>
      {children}
    </Tag>
  )
}
