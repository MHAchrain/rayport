import { forwardRef } from 'react'
import './Button.css'

const Button = forwardRef(function Button(
  { variant = 'primary', href, className = '', children, ...props }, ref
) {
  const classes = `ui-button ui-button--${variant} ${className}`.trim()
  if (href) return <a ref={ref} href={href} className={classes} {...props}>{children}</a>
  return <button ref={ref} type="button" className={classes} {...props}>{children}</button>
})

export default Button
