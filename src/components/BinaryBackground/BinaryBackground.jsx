import { useBinaryCanvas } from '../../hooks/useBinaryCanvas';
import './BinaryBackground.css';

export function BinaryBackground() {
  const canvasRef = useBinaryCanvas();

  return <canvas ref={canvasRef} className="binary-canvas" aria-hidden="true" />;
}

export default BinaryBackground;
