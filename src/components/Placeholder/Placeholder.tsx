import './Placeholder.css';

type Ratio = '16/9' | '16/10' | '4/3' | '3/2' | '4/5' | '3/1';
type Tone = 'light' | 'mid';

interface PlaceholderProps {
  /** What will go here (shown in the box, and used as the aria-label). */
  label?: string;
  ratio?: Ratio;
  tone?: Tone;
  outlined?: boolean;
  rounded?: boolean;
  className?: string;
}

/**
 * Grey image/video slot from the wireframes. Swap each one for an <img>,
 * <video> or product screenshot as assets arrive.
 */
export default function Placeholder({
  label,
  ratio = '16/9',
  tone = 'light',
  outlined = false,
  rounded = true,
  className = '',
}: PlaceholderProps) {
  const classes = [
    'placeholder',
    `placeholder--r${ratio.replace('/', '-')}`,
    `placeholder--${tone}`,
    outlined ? 'placeholder--outlined' : '',
    rounded ? 'placeholder--rounded' : '',
    className,
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <div
      className={classes}
      {...(label ? { role: 'img', 'aria-label': label } : { 'aria-hidden': true })}
    >
      {label}
    </div>
  );
}
