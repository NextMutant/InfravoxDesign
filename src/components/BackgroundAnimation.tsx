"use client"
import { useEffect, useRef } from 'react'
import anime from 'animejs'

export default function BackgroundAnimation() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    let reqId: number;
    let width = window.innerWidth
    let height = window.innerHeight

    const resize = () => {
      width = window.innerWidth
      height = window.innerHeight
      canvas.width = width
      canvas.height = height
    }
    resize()
    window.addEventListener('resize', resize)

    const N = 150; // Number of nodes
    const colors = ['#ffffff', '#888888', '#444444']
    
    // Generate nodes
    const nodes = Array.from({ length: N }).map((_, i) => {
      // 1. Burst state (First Animation)
      const bAngle = Math.random() * Math.PI * 2
      // Constrained max radius so it doesn't reach the header (dialed in slightly larger)
      const bTargetRadius = Math.random() * (Math.min(canvas.width, canvas.height) / 2.6) + 35
      
      // 2. Sphere state (Fibonacci sphere distribution)
      const phi = Math.acos(1 - 2 * (i + 0.5) / N);
      const theta = Math.PI * (1 + Math.sqrt(5)) * i;
      
      const sx = Math.cos(theta) * Math.sin(phi);
      const sy = Math.sin(theta) * Math.sin(phi);
      const sz = Math.cos(phi);

      return {
        color: colors[Math.floor(Math.random() * colors.length)],
        size: Math.random() * 5 + 3,
        
        bAngle,
        bRadius: 0,
        bTargetRadius,
        
        sx, sy, sz,
      }
    })

    // Pre-calculate nearest neighbors for the wireframe sphere lines
    const connections: [number, number][] = [];
    const edgeSet = new Set<string>();
    
    for (let i = 0; i < N; i++) {
      const distances = [];
      for (let j = 0; j < N; j++) {
        if (i === j) continue;
        const dx = nodes[i].sx - nodes[j].sx;
        const dy = nodes[i].sy - nodes[j].sy;
        const dz = nodes[i].sz - nodes[j].sz;
        distances.push({ index: j, dist: dx*dx + dy*dy + dz*dz });
      }
      distances.sort((a, b) => a.dist - b.dist);
      // Connect to 6 nearest neighbors to form a solid triangulated mesh
      for (let k = 0; k < 6; k++) {
        const neighbor = distances[k].index;
        const minIndex = Math.min(i, neighbor);
        const maxIndex = Math.max(i, neighbor);
        const edgeId = `${minIndex}-${maxIndex}`;
        if (!edgeSet.has(edgeId)) {
          edgeSet.add(edgeId);
          connections.push([minIndex, maxIndex]);
        }
      }
    }

    const globalState = {
      sphereRotationY: 0,
      sphereRotationX: 0,
      transitionProgress: 0
    };

    // Phase 1: Burst Outwards
    anime({
      targets: nodes,
      bRadius: (n: any) => n.bTargetRadius,
      duration: 2500,
      easing: 'easeOutElastic(1, .6)',
      delay: anime.stagger(15, {start: 100}),
      complete: () => {
        // Subtle breathing while in burst state
        anime({
          targets: nodes,
          bRadius: (n: any) => n.bTargetRadius + (Math.random() * 20 - 10),
          bAngle: (n: any) => n.bAngle + (Math.random() * 0.04 - 0.02),
          duration: () => anime.random(2500, 4500),
          easing: 'easeInOutSine',
          direction: 'alternate',
          loop: true
        })
      }
    });

    // Phase 2: Infinitely loop between Burst (0) and Sphere (1)
    anime.timeline({
      targets: globalState,
      loop: true,
    })
    .add({
      transitionProgress: 1,
      duration: 4000,
      easing: 'easeInOutCubic',
      delay: 5000 // Stay in burst mode for 5 seconds
    })
    .add({
      transitionProgress: 0,
      duration: 4000,
      easing: 'easeInOutCubic',
      delay: 6000 // Stay in globe mode for 6 seconds before morphing back
    });

    const draw = () => {
      ctx.clearRect(0, 0, width, height)
      const centerX = width / 2
      const centerY = height / 2
      const sphereRadius = Math.min(width, height) / 2.5;

      // Constant gentle rotation
      globalState.sphereRotationY += 0.003;
      globalState.sphereRotationX += 0.001;
      
      const cosY = Math.cos(globalState.sphereRotationY);
      const sinY = Math.sin(globalState.sphereRotationY);
      const cosX = Math.cos(globalState.sphereRotationX);
      const sinX = Math.sin(globalState.sphereRotationX);

      const p = globalState.transitionProgress;
      
      // Calculate positions
      const currentNodes = nodes.map(node => {
        // Burst 2D position (with continuous global rotation applied)
        const currentBAngle = node.bAngle + (globalState.sphereRotationY * 0.8);
        const bx = centerX + Math.cos(currentBAngle) * node.bRadius;
        const by = centerY + Math.sin(currentBAngle) * node.bRadius;

        // Sphere 3D position
        let rx = node.sx * cosY - node.sz * sinY;
        let rz = node.sx * sinY + node.sz * cosY;
        let ry = node.sy * cosX - rz * sinX;
        rz = node.sy * sinX + rz * cosX;

        const spx = centerX + rx * sphereRadius;
        const spy = centerY + ry * sphereRadius;
        
        // Depth projection (0 = back, 1 = front)
        const depth = (rz + 1) / 2; 

        // Interpolate between Burst and Sphere based on transitionProgress (p)
        const x = bx * (1 - p) + spx * p;
        const y = by * (1 - p) + spy * p;
        
        return { x, y, depth, color: node.color, size: node.size };
      });

      // 1. Draw Burst Lines (center to nodes) - fading out
      if (p < 1) {
        ctx.globalAlpha = 1 - p;
        currentNodes.forEach(node => {
          ctx.beginPath()
          ctx.moveTo(centerX, centerY)
          ctx.lineTo(node.x, node.y)
          ctx.strokeStyle = 'rgba(255, 255, 255, 0.15)'
          ctx.lineWidth = 1
          ctx.stroke()
        });
      }

      // 2. Draw Sphere Lines (node to node) - fading in
      if (p > 0) {
        connections.forEach(([i, j]) => {
          const n1 = currentNodes[i];
          const n2 = currentNodes[j];
          const avgDepth = (n1.depth + n2.depth) / 2;
          
          ctx.globalAlpha = p * (0.05 + avgDepth * 0.25); // Dimmer lines at the back
          ctx.beginPath()
          ctx.moveTo(n1.x, n1.y)
          ctx.lineTo(n2.x, n2.y)
          ctx.strokeStyle = '#ffffff';
          ctx.lineWidth = 1;
          ctx.stroke()
        });
      }

      // 3. Draw Nodes
      currentNodes.forEach(node => {
        // Fade nodes in the back of the sphere
        if (p > 0) {
           ctx.globalAlpha = (1 - p) + (p * (0.2 + node.depth * 0.8));
        } else {
           ctx.globalAlpha = 1;
        }
        
        ctx.beginPath()
        let radius = node.size;
        // Make nodes in the back slightly smaller
        if (p > 0) {
           radius = radius * (1 - p) + (radius * (0.4 + node.depth * 0.6)) * p; 
        }
        ctx.arc(node.x, node.y, Math.max(0.1, radius), 0, Math.PI * 2)
        ctx.fillStyle = node.color
        ctx.fill()
      })

      ctx.globalAlpha = 1;
      reqId = requestAnimationFrame(draw)
    }
    draw()

    return () => {
      window.removeEventListener('resize', resize)
      anime.remove(nodes)
      anime.remove(globalState)
      cancelAnimationFrame(reqId)
    }
  }, [])

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
      <canvas 
        ref={canvasRef} 
        className="w-full h-full opacity-[0.65] mix-blend-screen"
      />
    </div>
  )
}
