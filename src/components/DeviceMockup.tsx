import Icon from './Icon';

/**
 * A pure CSS laptop mockup that keeps the supplied dashboard screenshot intact.
 * Click the screen to inspect the original full-resolution image.
 */
export default function DeviceMockup({
  image,
  alt,
  label,
  eyebrow,
  compact = false,
}: {
  image: string;
  alt: string;
  label: string;
  eyebrow?: string;
  compact?: boolean;
}) {
  return (
    <div className={`device-showcase${compact ? ' compact' : ''}`}>
      <div className="device-showcase-top">
        {eyebrow ? <span className="preview-kicker">{eyebrow}</span> : null}
        <strong>{label}</strong>
      </div>
      <div className="premium-laptop">
        <div className="premium-laptop-display">
          <span className="premium-laptop-camera" aria-hidden="true" />
          <a href={image} target="_blank" rel="noopener noreferrer" className="premium-laptop-screen" aria-label={`Open full-resolution ${label} dashboard screenshot`}>
            <img src={image} alt={alt} loading="lazy" />
          </a>
        </div>
        <div className="premium-laptop-hinge" aria-hidden="true" />
        <div className="premium-laptop-deck" aria-hidden="true">
          <div className="premium-laptop-keyboard">
            {Array.from({ length: 60 }, (_, i) => <span key={i} />)}
          </div>
          <span className="premium-laptop-trackpad" />
        </div>
        <div className="premium-laptop-lip" aria-hidden="true" />
        <div className="premium-laptop-shadow" aria-hidden="true" />
      </div>
      <div className="device-showcase-foot">
        <span><Icon name="check" size={14} /> Actual platform dashboard</span>
        <span className="device-view-note">Select the screen to enlarge</span>
      </div>
    </div>
  );
}
