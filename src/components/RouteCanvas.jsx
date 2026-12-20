import { useEffect, useRef } from 'react';
import { drawRoute } from './drawRoute.js';

export default function RouteCanvas() {
  const canvas = useRef(null);
  useEffect(() => drawRoute(canvas.current), []);
  return <canvas ref={canvas} role="img" aria-label="Animated illustration of a vehicle travelling along a route on a street map" />;
}
