/**
 * The glass lettering. Same recipe as a translucent bevel & emboss in Photoshop:
 * a soft dome is built from each letter's shape, lit from the top-left (-45°, like the Figma glass),
 * then a bright rim on the lit edge, a tinted inner shadow on the far edge and a soft lift off the velvet.
 * Inside each letter you see the same velvet, tinted like coloured glass (see .glass in styles.css).
 * Two sizes so the bevel stays in proportion: lg for the landing name, md for section titles.
 */
function GlassFilter({ id, s }: { id: string; s: number }) {
  return (
    <filter id={id} x="-12%" y="-35%" width="124%" height="170%" colorInterpolationFilters="sRGB">
      {/* dome + specular: the curved glass surface catching light from the top-left */}
      <feGaussianBlur in="SourceAlpha" stdDeviation={3.2 * s} result="dome" />
      <feSpecularLighting in="dome" surfaceScale={4.5 * s} specularConstant="1.25" specularExponent="38" lightingColor="#fff6f2" result="spec">
        <feDistantLight azimuth="225" elevation="38" />
      </feSpecularLighting>
      <feComposite in="spec" in2="SourceAlpha" operator="in" result="shine" />
      {/* inner shadow on the far (bottom-right) edge */}
      <feOffset in="SourceAlpha" dx={-3.5 * s} dy={-4.5 * s} result="o1" />
      <feComposite in="SourceAlpha" in2="o1" operator="out" result="farEdge" />
      <feGaussianBlur in="farEdge" stdDeviation={2.4 * s} result="farBlur" />
      <feFlood floodColor="#12030a" floodOpacity=".6" />
      <feComposite in2="farBlur" operator="in" result="inner" />
      {/* crisp bright rim on the lit edge */}
      <feOffset in="SourceAlpha" dx={2 * s} dy={2.4 * s} result="o2" />
      <feComposite in="SourceAlpha" in2="o2" operator="out" result="litEdge" />
      <feGaussianBlur in="litEdge" stdDeviation={0.6 * s} result="litBlur" />
      <feFlood floodColor="#fff8f4" floodOpacity=".85" />
      <feComposite in2="litBlur" operator="in" result="rim" />
      {/* soft lift off the velvet */}
      <feGaussianBlur in="SourceAlpha" stdDeviation={7 * s} result="lift" />
      <feOffset in="lift" dy={8 * s} result="liftO" />
      <feFlood floodColor="#181608" floodOpacity=".32" />
      <feComposite in2="liftO" operator="in" result="drop" />
      <feMerge>
        <feMergeNode in="drop" />
        <feMergeNode in="SourceGraphic" />
        <feMergeNode in="inner" />
        <feMergeNode in="shine" />
        <feMergeNode in="rim" />
      </feMerge>
    </filter>
  );
}

export function GlassDefs() {
  return (
    <svg width="0" height="0" aria-hidden style={{ position: "absolute" }} focusable="false">
      <defs>
        <GlassFilter id="glass-lg" s={1} />
        <GlassFilter id="glass-md" s={0.55} />
        <GlassFilter id="glass-sm" s={0.32} />
      </defs>
    </svg>
  );
}
