import componentStyles from './Shirt.module.css';
import { localClass } from '../../styles/localClass';

const styles = componentStyles;

export function Shirt({
  number,
  goalkeeper = false,
  ghost = false,
}: {
  number?: number;
  goalkeeper?: boolean;
  ghost?: boolean;
}) {
  const fill = ghost ? '#f4faf0' : goalkeeper ? '#e9d37b' : '#d9424f';
  return (
    <svg className={localClass(styles, 'shirt-svg')} viewBox="0 0 80 76" aria-hidden="true">
      <path
        d="m23 8 9-4c4 4 12 4 16 0l9 4 19 16-12 14-8-6v39H24V32l-8 6L4 24Z"
        fill="#000"
        opacity=".12"
        transform="translate(0 3)"
      />
      <path d="m23 6 9-4c4 4 12 4 16 0l9 4 19 16-12 14-8-6v39H24V30l-8 6L4 22Z" fill={fill} />
      <path d="m23 6 5 22v41h-4V30l-8 6L4 22Z" fill="#000" opacity={ghost ? '.025' : '.06'} />
      <path d="m57 6-5 22v41h4V30l8 6 12-14Z" fill="#fff" opacity=".09" />
      <path
        d="M32 2c4 4 12 4 16 0l-2 6c-4 3-8 3-12 0Z"
        fill={goalkeeper ? '#79682d' : ghost ? '#bad0b2' : '#a92436'}
      />
      <path
        d="m7 20 11 12m55-12L62 32"
        stroke={goalkeeper ? '#9d8742' : ghost ? '#d4e2cc' : '#f7d8d6'}
        strokeWidth="3"
      />
      {number !== undefined && (
        <text
          x="40"
          y="49"
          textAnchor="middle"
          fill={goalkeeper ? '#3f422d' : '#fff'}
          fontSize="27"
          fontWeight="750"
          fontFamily="Arial, sans-serif"
        >
          {number}
        </text>
      )}
    </svg>
  );
}
