import { forwardRef, type ButtonHTMLAttributes, type MouseEvent, type ReactNode } from 'react';
import { Link, type LinkProps } from 'react-router-dom';
import { Icon, type IconName } from './Icon';

type Variant = 'primary' | 'secondary' | 'ghost' | 'outline' | 'danger';
type Size = 'sm' | 'md' | 'lg';

interface Common { variant?: Variant; size?: Size; icon?: IconName; iconRight?: IconName; block?: boolean; iconOnly?: boolean; children?: ReactNode }

const cls = ({ variant = 'secondary', size = 'md', block, iconOnly }: Common, extra?: string) =>
  ['btn', variant !== 'secondary' && `btn-${variant}`, size !== 'md' && `btn-${size}`, block && 'btn-block', iconOnly && 'btn-icon', extra].filter(Boolean).join(' ');

/** Material-style ripple from the pointer position. Pure transform/opacity. */
function ripple(e: MouseEvent<HTMLElement>) {
  const el = e.currentTarget;
  const r = el.getBoundingClientRect();
  const size = Math.max(r.width, r.height);
  const s = document.createElement('span');
  s.className = 'ripple';
  s.style.width = s.style.height = `${size}px`;
  s.style.left = `${e.clientX - r.left - size / 2}px`;
  s.style.top = `${e.clientY - r.top - size / 2}px`;
  el.appendChild(s);
  window.setTimeout(() => s.remove(), 650);
}

export const Button = forwardRef<HTMLButtonElement, Common & ButtonHTMLAttributes<HTMLButtonElement>>(function Button(
  { variant, size, icon, iconRight, block, iconOnly, className, children, onClick, type = 'button', ...rest }, ref,
) {
  return (
    <button ref={ref} type={type} className={cls({ variant, size, block, iconOnly }, className)}
      onClick={(e) => { if (!rest.disabled) ripple(e); onClick?.(e); }} {...rest}>
      {icon && <Icon name={icon} />}
      {children}
      {iconRight && <Icon name={iconRight} />}
    </button>
  );
});

export function ButtonLink({ variant, size, icon, iconRight, block, iconOnly, className, children, ...rest }: Common & LinkProps) {
  return (
    <Link className={cls({ variant, size, block, iconOnly }, className)} onClick={ripple} {...rest}>
      {icon && <Icon name={icon} />}
      {children}
      {iconRight && <Icon name={iconRight} />}
    </Link>
  );
}
