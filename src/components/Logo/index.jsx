import PropTypes from 'prop-types';
import './styles.scss';

// Subset of Chivo variable font (wght 100–900) containing only "<ES/>"
const CHIVO_SUBSET_DATA_URL =
  'data:font/woff2;base64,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';

export default function Logo({ className = '', ...props }) {
  return (
    <svg
      className={`logo ${className}`.trim()}
      viewBox="0 0 102 34"
      width="102"
      height="34"
      role="img"
      {...props}
    >
      <title>Ethan Schmidt</title>
      <defs>
        <style>{`
          @font-face {
            font-family: 'ChivoSubset';
            font-style: normal;
            font-weight: 100 900;
            src: url("${CHIVO_SUBSET_DATA_URL}") format("woff2");
          }
        `}</style>
      </defs>
      <rect
        className="logo__bg"
        x="1"
        y="1"
        width="100"
        height="32"
        rx="4"
        strokeWidth={1.4}
      />
      <text className="logo__text" x="51" y="15" fontFamily="'ChivoSubset'" fontSize={28}>
        <tspan className="logo__open" fontWeight="600">
          &lt;
        </tspan>
        <tspan className="logo__initials" fontWeight="500" dy="0.06em">
          ES
        </tspan>
        <tspan className="logo__close" fontWeight="600" dy="-0.06em">
          /&gt;
        </tspan>
      </text>
    </svg>
  );
}

Logo.propTypes = {
  className: PropTypes.string
};

Logo.defaultProps = {
  className: ''
};
