export function Controller() {
  return <svg width="34" height="28" viewBox="0 0 32 24" fill="none" aria-hidden="true" shapeRendering="crispEdges"><path fill="currentColor" d="M6 2h7v2h6V2h7v2h3v5h2v12h-3v2h-4v-2h-3v-4H11v4H8v2H4v-2H1V9h2V4h3z"/><path fill="#f7f6ed" d="M8 6h3v3h3v3h-3v3H8v-3H5V9h3zm13 4h3v3h-3zm4-4h3v3h-3z"/></svg>
}

export function Speaker({ muted }: { muted: boolean }) {
  return <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="M3 9h4l5-4v14l-5-4H3z"/>{muted ? <path d="m16 9 6 6m0-6-6 6"/> : <><path d="M16 8q4 4 0 8"/><path d="M19 5q7 7 0 14"/></>}</svg>
}
