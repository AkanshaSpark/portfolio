import { FiArrowUpRight, FiDownload } from 'react-icons/fi';
import { useMagnetic } from '../hooks/useMagnetic';

export default function MagneticButton({ children, href, variant = 'primary', download = false }) {
  const magnetic = useMagnetic(0.2);
  const Icon = download ? FiDownload : FiArrowUpRight;
  const classes =
    variant === 'primary'
      ? 'border-pearl/20 bg-pearl text-ink shadow-glow'
      : 'border-line bg-white/5 text-pearl hover:bg-white/10';

  return (
    <a
      ref={magnetic.ref}
      href={href}
      download={download}
      onMouseMove={magnetic.onMouseMove}
      onMouseLeave={magnetic.onMouseLeave}
      className={`magnetic-button group relative inline-flex h-12 items-center gap-3 overflow-hidden rounded-full border px-5 text-sm font-semibold transition duration-500 ${classes}`}
    >
      <span className="absolute inset-0 translate-y-full bg-mint/30 transition duration-500 group-hover:translate-y-0" />
      <span className="relative">{children}</span>
      <Icon className="relative h-4 w-4 transition duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
    </a>
  );
}
