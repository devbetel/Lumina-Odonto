import { cn } from '../../utils/cn'

type MapIllustrationProps = {
  label: string
  className?: string
}

/**
 * Mapa estilizado em SVG (sem APIs pagas ou requisições externas).
 * As ruas, o parque e a estação são ilustrativos. Os rótulos se adaptam à
 * largura do bloco via container query (`.map-art` em index.css): em mapas
 * estreitos, textos secundários somem e os essenciais ficam maiores.
 */
export function MapIllustration({ label, className }: MapIllustrationProps) {
  return (
    <div
      role="img"
      aria-label={label}
      className={cn(
        'map-art',
        className ?? 'relative aspect-[16/10] w-full overflow-hidden rounded-[24px]',
      )}
    >
      <svg
        viewBox="0 0 640 400"
        preserveAspectRatio="xMidYMid slice"
        className="h-full w-full"
        aria-hidden="true"
        focusable="false"
      >
        <rect width="640" height="400" fill="#ECE5DB" />

        {/* quadras */}
        <g fill="#F5F1EA" stroke="#E1D8CB" strokeWidth="1">
          <rect x="24" y="22" width="186" height="104" rx="14" />
          <rect x="262" y="22" width="146" height="104" rx="14" />
          <rect x="24" y="170" width="186" height="74" rx="14" />
          <rect x="262" y="170" width="146" height="74" rx="14" />
          <rect x="24" y="286" width="186" height="92" rx="14" />
          <rect x="262" y="286" width="146" height="92" rx="14" />
          <rect x="458" y="170" width="158" height="74" rx="14" />
          <rect x="458" y="286" width="158" height="92" rx="14" />
        </g>

        {/* parque */}
        <g>
          <rect x="458" y="22" width="158" height="104" rx="18" fill="#CFE7DA" />
          <path
            d="M472 96c22-20 44-6 62-24 14-14 30-12 44-6M500 40c22 0 40 12 54 30"
            fill="none"
            stroke="#FAF9F6"
            strokeWidth="5"
            strokeLinecap="round"
          />
          <g fill="#B3DAC6">
            <circle cx="486" cy="52" r="11" />
            <circle cx="516" cy="64" r="8" />
            <circle cx="574" cy="46" r="13" />
            <circle cx="586" cy="92" r="9" />
            <circle cx="536" cy="100" r="7" />
          </g>
        </g>

        {/* ruas secundárias */}
        <g stroke="#FAF9F6" strokeWidth="10" strokeLinecap="round">
          <path d="M232 0v400" />
          <path d="M430 0v400" />
          <path d="M0 148h640" />
          <path d="M0 268h640" />
        </g>

        {/* avenida principal */}
        <path
          d="M-20 336C170 312 418 258 665 164"
          fill="none"
          stroke="#DDD3C5"
          strokeWidth="30"
          strokeLinecap="round"
        />
        <path
          d="M-20 336C170 312 418 258 665 164"
          fill="none"
          stroke="#FAF9F6"
          strokeWidth="26"
          strokeLinecap="round"
        />
        <path
          d="M-20 336C170 312 418 258 665 164"
          fill="none"
          stroke="#D9CFC1"
          strokeWidth="1.5"
          strokeDasharray="10 12"
        />

        {/* rótulos do mapa */}
        <text
          className="map-label-moema"
          x="38"
          y="72"
          fill="#0F4C4A"
          fontFamily="Fraunces, Georgia, serif"
          fontSize="27"
          fontWeight="600"
          letterSpacing="-0.5"
        >
          Moema
        </text>
        <text
          className="map-label-city"
          x="40"
          y="93"
          fill="#6B7280"
          fontFamily="Manrope, sans-serif"
          fontSize="11"
          fontWeight="600"
          letterSpacing="1.6"
        >
          SÃO PAULO · SP
        </text>
        <text
          className="map-label-park"
          x="466"
          y="120"
          fill="#0F4C4A"
          fontFamily="Manrope, sans-serif"
          fontSize="12"
          fontWeight="700"
          letterSpacing="0.9"
        >
          PARQUE IBIRAPUERA
        </text>
        <text
          className="map-label-avenue"
          x="64"
          y="322"
          fill="#6B7280"
          fontFamily="Manrope, sans-serif"
          fontSize="15"
          fontWeight="700"
          letterSpacing="0.9"
          transform="rotate(-12 64 322)"
        >
          AV. IBIRAPUERA
        </text>

        {/* metrô ilustrativo */}
        <g transform="translate(586 366)">
          <circle r="6" fill="#0F4C4A" />
          <text
            className="map-label-metro"
            x="-12"
            y="22"
            textAnchor="end"
            fill="#4B5563"
            fontFamily="Manrope, sans-serif"
            fontSize="14"
            fontWeight="700"
            letterSpacing="0.4"
          >
            Metrô Eucaliptos
          </text>
        </g>

        {/* marcador da clínica */}
        <g>
          <circle cx="350" cy="218" r="34" fill="#A7F3D0" className="map-pulse" />
          <circle cx="350" cy="218" r="20" fill="#FAF9F6" stroke="#0F4C4A" strokeWidth="1.5" />
          <path
            d="M350 182c-19 0-34 15-34 34 0 26 34 52 34 52s34-26 34-52c0-19-15-34-34-34Z"
            fill="#0F4C4A"
            stroke="#FAF9F6"
            strokeWidth="3"
          />
          <circle cx="350" cy="216" r="12" fill="#A7F3D0" />
          <path
            d="M350 209.5c-2-1.6-4.3-2.3-6.3-1.7-2.6.7-4.1 3.3-3.7 6.2.4 3.1 2.3 5.3 3.1 8.9.6 2.4 1 5 2.4 5 1.5 0 1.6-3.1 2.3-5.4.5-1.6 1.4-2.1 2.2-2.1s1.7.5 2.2 2.1c.7 2.3.8 5.4 2.3 5.4 1.4 0 1.8-2.6 2.4-5 .8-3.6 2.7-5.8 3.1-8.9.4-2.9-1.1-5.5-3.7-6.2-2-.6-4.3.1-6.3 1.7Z"
            fill="none"
            stroke="#0F4C4A"
            strokeWidth="1.4"
            strokeLinejoin="round"
          />

          <g transform="translate(394 188)">
            <rect
              width="190"
              height="60"
              rx="15"
              fill="#FFFFFF"
              stroke="#E7E0D5"
              strokeWidth="1.2"
            />
            <text
              className="map-label-clinic"
              x="17"
              y="28"
              fill="#111827"
              fontFamily="Fraunces, Georgia, serif"
              fontSize="24"
              fontWeight="600"
            >
              Lumina
            </text>
            <text
              className="map-label-clinic-sub"
              x="18"
              y="46"
              fill="#0F4C4A"
              fontFamily="Manrope, sans-serif"
              fontSize="9.5"
              fontWeight="700"
              letterSpacing="2.4"
            >
              ODONTOLOGIA
            </text>
          </g>
        </g>
      </svg>

      <span className="absolute bottom-3 left-3 rounded-full border border-sand bg-white/90 px-3 py-1.5 text-[0.6875rem] font-semibold text-ink-soft backdrop-blur-sm">
        Mapa ilustrativo
      </span>
    </div>
  )
}
