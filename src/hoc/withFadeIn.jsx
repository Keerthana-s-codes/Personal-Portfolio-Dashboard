import { useEffect, useRef, useState } from 'react'

function withFadeIn(WrappedComponent, options = {}) {
  const { threshold = 0.1, rootMargin = '0px' } = options

  return function WithFadeInComponent(props) {
    const [isVisible, setIsVisible] = useState(false)
    const ref = useRef(null)

    useEffect(() => {
      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            setIsVisible(true)
          }
        },
        { threshold, rootMargin }
      )

      if (ref.current) {
        observer.observe(ref.current)
      }

      return () => observer.disconnect()
    }, [threshold, rootMargin])

    return (
      <div
        ref={ref}
        style={{
          opacity: isVisible ? 1 : 0,
          transform: isVisible ? 'translateY(0)' : 'translateY(20px)',
          transition: 'opacity 0.6s ease, transform 0.6s ease',
        }}
      >
        <WrappedComponent {...props} />
      </div>
    )
  }
}

export default withFadeIn
