import { forwardRef } from 'react';

/** Shared button/link styling. Use variant="primary", "outline", "light" or "ghost". */
const Button = forwardRef(function Button({
  as: Component = 'button',
  variant = 'primary',
  className = '',
  type = 'button',
  children,
  ...props
}, ref) {
  const classes = ['button', `button-${variant}`, className].filter(Boolean).join(' ');
  return <Component ref={ref} className={classes} type={Component === 'button' ? type : undefined} {...props}>{children}</Component>;
});

export default Button;
