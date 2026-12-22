export default function ProjectSub() {
  return (
    <div className="sub-station">
      <svg viewBox="0 0 144 84" shapeRendering="crispEdges" aria-hidden="true">
        <path fill="#fff" opacity=".36" d="M106 46l38-16v43l-38-20z"/>
        {[[16,29,2],[25,37,1],[11,42,1],[21,47,2],[32,46,1],[99,13,1],[104,5,2]].map(([x,y,r]) =>
          <circle key={x} cx={x} cy={y} r={r} fill="none" stroke="white" />)}
        {[[110,21],[125,14],[129,27],[16,68],[29,75]].map(([x,y]) =>
          <g key={x} transform={`translate(${x} ${y})`}>
            <path fill="#13748a" d="M0 0h5v1h2v1l3-2v5L7 3v1H0V3h-2V1h2z"/>
            <path fill="white" d="M0 1h1v1H0z"/>
          </g>)}
        <g className="sub-hull" stroke="#0e2a35" strokeWidth="2" fill="#ffbf18">
          <path fill="#587688" d="M34 48h15v5H34zM31 39h5v9h-5zM31 53h5v9h-5zM66 27V14h4v-3h10v7h-8v9z"/>
          <path d="M55 35v-9h4v-3h22v3h4v9zM41 46h6v-6h4v-4h7v-3h34v2h6v4h5v6h4v12h-4v5h-6v4H55v-3h-6v-5h-8z"/>
          <path stroke="none" fill="#70321c" opacity=".34" d="M42 54h9v4h7v2h39v-2h5v3h-6v4H56v-3h-6v-5h-8z"/>
          <path stroke="#fff8cb" d="M58 38h17m-22 3h4m4-13h12"/>
          <path d="M105 46h5v9h-5z" fill="#fff9c3"/>
          <path d="M64 66v5m25-5v5M55 71h42M61 30h4m3 0h4M51 48h7m-7 4h7"/>
          {[69,90].map(x => <g key={x} transform={`translate(${x} 50)`}>
            <circle r="9" fill="#ecf9ff"/><circle r="6" fill="#13748a"/>
            <path d="M-4 1l5-5m-1 7l3-3" stroke="#8ff4ff"/>
          </g>)}
        </g>
      </svg>
      </div>
  );
}
