import { useEffect, useRef } from 'react';
import { motion } from 'motion/react'; // Assuming this import path is correct

// Interface definition is kept as a comment for context, but not used in pure JS
// interface Node {
//   x: number;
//   y: number;
//   vx: number;
//   vy: number;
//   connections: number[];
// }

export function AbstractNetwork() {
  const canvasRef = useRef(null);
  // Use a ref to hold the array of node objects
  const nodesRef = useRef([]); 
  const animationFrameRef = useRef();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // --- Node Initialization and Canvas Sizing ---
    const initNodes = () => {
      const nodeCount = 25;
      nodesRef.current = [];

      for (let i = 0; i < nodeCount; i++) {
        // Node structure (equivalent to the TypeScript interface)
        nodesRef.current.push({
          x: Math.random() * canvas.width,
          y: Math.random() * canvas.height,
          vx: (Math.random() - 0.5) * 0.3,
          vy: (Math.random() - 0.5) * 0.3,
          connections: [],
        });
      }

      // Create connections between nearby nodes
      nodesRef.current.forEach((node, i) => {
        const connectionsToMake = Math.floor(Math.random() * 3) + 1;
        for (let j = 0; j < connectionsToMake; j++) {
          const targetIndex = Math.floor(Math.random() * nodeCount);
          if (targetIndex !== i && !node.connections.includes(targetIndex)) {
            node.connections.push(targetIndex);
          }
        }
      });
    };

    const resizeCanvas = () => {
      canvas.width = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
      initNodes(); // Re-initialize nodes on resize
    };

    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    // --- Animation Loop ---
    const animate = () => {
      if (!ctx || !canvas) return;

      ctx.clearRect(0, 0, canvas.width, canvas.height);
      const nodes = nodesRef.current;

      // Update and draw nodes
      nodes.forEach((node, i) => {
        // 1. Update position and bounce logic
        node.x += node.vx;
        node.y += node.vy;

        if (node.x < 0 || node.x > canvas.width) node.vx *= -1;
        if (node.y < 0 || node.y > canvas.height) node.vy *= -1;

        node.x = Math.max(0, Math.min(canvas.width, node.x));
        node.y = Math.max(0, Math.min(canvas.height, node.y));

        // 2. Draw connections and 'data packets'
        node.connections.forEach((targetIndex) => {
          const target = nodes[targetIndex];
          if (!target) return;

          const distance = Math.sqrt(
            Math.pow(target.x - node.x, 2) + Math.pow(target.y - node.y, 2)
          );

          // Only draw if distance is reasonable (distance < 200)
          if (distance < 200) {
            // Draw connection line
            ctx.beginPath();
            ctx.moveTo(node.x, node.y);
            ctx.lineTo(target.x, target.y);
            // Opacity decreases with distance
            ctx.strokeStyle = `rgba(188, 108, 37, ${0.3 * (1 - distance / 200)})`;
            ctx.lineWidth = 1.5;
            ctx.stroke();

            // Draw data packets moving along connections
            // Use (Date.now() % 3000) / 3000 as a percentage (0 to 1) for movement along the line
            const progress = (Date.now() % 3000) / 3000; 
            const packetX = node.x + (target.x - node.x) * progress;
            const packetY = node.y + (target.y - node.y) * progress;
            
            ctx.beginPath();
            ctx.arc(packetX, packetY, 2, 0, Math.PI * 2);
            ctx.fillStyle = '#BC6C25'; // Data packet color
            ctx.fill();
          }
        });

        // 3. Draw node
        ctx.beginPath();
        ctx.arc(node.x, node.y, 4, 0, Math.PI * 2);
        ctx.fillStyle = '#FEFAE0'; // Node core color
        ctx.fill();
        
        // 4. Glow effect
        ctx.beginPath();
        ctx.arc(node.x, node.y, 8, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(254, 250, 224, 0.2)'; // Glow color
        ctx.fill();
      });

      animationFrameRef.current = requestAnimationFrame(animate);
    };

    animate(); // Start the animation loop

    // --- Cleanup ---
    return () => {
      window.removeEventListener('resize', resizeCanvas);
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current);
      }
    };
  }, []);

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 1, delay: 0.3 }}
      className="w-full h-full"
    >
      <canvas
        ref={canvasRef}
        className="w-full h-full"
        style={{ filter: 'blur(0.5px)' }}
      />
    </motion.div>
  );
}