import React, { useState, useRef, useMemo, useEffect } from 'react';
import { useTheme } from '../../context/ThemeContext';
import { Canvas, useFrame } from '@react-three/fiber';
import { Image, Float, Line } from '@react-three/drei';
import { StarsBackground } from '../ui/stars';
import * as THREE from 'three';

class GlobeErrorBoundary extends React.Component {
  constructor(props) { super(props); this.state = { hasError: false }; }
  static getDerivedStateFromError() { return { hasError: true }; }
  componentDidCatch(error) { console.warn('Globe Image Loading Error:', error); }
  render() { if (this.state.hasError) return null; return this.props.children; }
}

const rawGlobeModules = import.meta.glob('../../assets/globe/*.jpg', { eager: true });
const globeImageUrls = Object.keys(rawGlobeModules)
  .sort((a, b) => {
    const numA = parseInt(a.match(/(\d+)\.jpg$/)?.[1] ?? '0');
    const numB = parseInt(b.match(/(\d+)\.jpg$/)?.[1] ?? '0');
    return numA - numB;
  })
  .map(key => rawGlobeModules[key].default);

const CarouselItem = ({ position, rotation, url, onClick, isSelected, isAnySelected, isDark = true }) => {
  const ref = useRef(null);
  const [hovered, setHovered] = useState(false);

  useEffect(() => {
    return () => { document.body.style.cursor = 'auto'; };
  }, []);

  useFrame((state, delta) => {
    if (!ref.current) return;
    const targetScale = isSelected ? 1.65 : (hovered ? 1.4 : 1);
    ref.current.scale.lerp(new THREE.Vector3(targetScale, targetScale, 1), delta * 8);

    const distanceMultiplier = isSelected ? 1.06 : (hovered ? 1.08 : 1);
    ref.current.position.lerp(position.clone().multiplyScalar(distanceMultiplier), delta * 6);

    const targetOpacity = isSelected ? 1 : (isAnySelected ? 0.1 : 0.9);
    ref.current.children.forEach(child => {
      if (child.material) {
        const mats = Array.isArray(child.material) ? child.material : [child.material];
        mats.forEach(m => {
          m.opacity = THREE.MathUtils.lerp(m.opacity, targetOpacity, delta * 4);
          m.transparent = true;
        });
      }
    });
  });

  return (
    <group
      ref={ref}
      position={position}
      rotation={rotation}
      onPointerOver={(e) => { e.stopPropagation(); if (!isAnySelected) document.body.style.cursor = 'pointer'; setHovered(true); }}
      onPointerOut={() => { document.body.style.cursor = 'auto'; setHovered(false); }}
      onClick={(e) => { e.stopPropagation(); onClick(); }}
    >
      <mesh>
        <planeGeometry args={[1.1, 1.5]} />
        <meshStandardMaterial color={(hovered || isSelected) ? (isDark ? '#2a2a2a' : '#e2e2e2') : (isDark ? '#1a1a1a' : '#f0f0f0')} roughness={0.5} metalness={0.5} side={THREE.DoubleSide} />
      </mesh>
      <Line
        points={[[-0.55,-0.75,0],[0.55,-0.75,0],[0.55,0.75,0],[-0.55,0.75,0],[-0.55,-0.75,0]]}
        color={(hovered || isSelected) ? '#4ecdc4' : 'white'}
        transparent opacity={0.5} lineWidth={1}
      />
      {url && (
        <>
          <Image url={url} transparent position={[0,0,0.01]} scale={[1.0,1.4]} side={THREE.DoubleSide} />
          <Image url={url} transparent position={[0,0,-0.01]} scale={[1.0,1.4]} rotation={[0,Math.PI,0]} side={THREE.DoubleSide} />
        </>
      )}
    </group>
  );
};

// 20 unique club tiles. When src/assets/globe/*.jpg are bundled, those are used
// directly. Otherwise each tile falls back to a seeded Picsum photo — deterministic
// per (title + index) so duplicate titles still get distinct images, and we no
// longer rely on drift-prone hardcoded Unsplash IDs.
const CLUB_TITLES = [
  'Music & Beats',
  'Dance Squad',
  'Painting Studio',
  'Photography',
  'Tech Builders',
  'Book Readers',
  'Culinary Arts',
  'Outdoor Hikers',
  'Yoga Retreat',
  'Gaming Hub',
  'Film Society',
  'Fitness Crew',
  'Design Thinking',
  'Poetry Slam',
  'Chess Masters',
  'Astronomy',
  'Theater Arts',
  'Coffee Lovers',
  'Fashion Forward',
  'Global Travel',
];

const slugify = (s) => s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');

export const SphereData = Array.from({ length: 20 }, (_, i) => {
  const title = CLUB_TITLES[i % CLUB_TITLES.length];
  const url = (globeImageUrls && globeImageUrls.length > 0)
    ? globeImageUrls[i % globeImageUrls.length]
    : `https://picsum.photos/seed/arrivio-${slugify(title)}-${i}/600/600`;
  return { id: i, title, url };
});

const CarouselGroup = ({ radius = 5, selectedIndex, setSelectedIndex, dragState }) => {
  const groupRef = useRef(null);
  const [targetRotation, setTargetRotation] = useState({ x: 0, y: 0 });

  const items = useMemo(() => {
    return SphereData.map((item, i) => {
      let layerIndex, indexInLayer, numItemsInLayer;
      if (i < 6)       { layerIndex=0; indexInLayer=i;    numItemsInLayer=6; }
      else if (i < 14) { layerIndex=1; indexInLayer=i-6;  numItemsInLayer=8; }
      else             { layerIndex=2; indexInLayer=i-14; numItemsInLayer=6; }

      let y, currentRadius;
      if (layerIndex===0)      { y=1.6;  currentRadius=radius*0.7; }
      else if (layerIndex===1) { y=0;    currentRadius=radius; }
      else                     { y=-1.6; currentRadius=radius*0.7; }

      const theta = indexInLayer * (Math.PI * 2) / numItemsInLayer;
      const position = new THREE.Vector3(Math.cos(theta)*currentRadius, y, Math.sin(theta)*currentRadius);
      const dummyObj = new THREE.Object3D();
      dummyObj.position.copy(position);
      dummyObj.lookAt(position.x*2, position.y*2, position.z*2);

      return { ...item, position, rotation: dummyObj.rotation, targetY: theta - Math.PI/2, targetX: Math.atan2(y, currentRadius) };
    });
  }, [radius]);

  // eslint-disable-next-line react-hooks/immutability -- three.js animation callback mutates ref-stored drag state
  useFrame((state, delta) => {
    if (!groupRef.current) return;
    if (selectedIndex !== null) {
      groupRef.current.rotation.y = THREE.MathUtils.lerp(groupRef.current.rotation.y, targetRotation.y, delta*4);
      groupRef.current.rotation.x = THREE.MathUtils.lerp(groupRef.current.rotation.x, targetRotation.x, delta*4);
      groupRef.current.position.y = THREE.MathUtils.lerp(groupRef.current.position.y, 0, delta*4);
    } else {
      if (dragState.isDragging.current) {
        groupRef.current.rotation.y += dragState.dragDelta.current.x * 0.005;
        groupRef.current.rotation.x += dragState.dragDelta.current.y * 0.005;
        // eslint-disable-next-line react-hooks/immutability -- ref-stored drag delta consumed each frame
        dragState.dragDelta.current = { x: 0, y: 0 };
      } else {
        // Momentum
        dragState.dragVelocity.current.x *= 0.95;
        dragState.dragVelocity.current.y *= 0.95;
        
        groupRef.current.rotation.y += dragState.dragVelocity.current.x * 0.005;
        groupRef.current.rotation.x += dragState.dragVelocity.current.y * 0.005;

        // Auto spin if almost no momentum
        if (Math.abs(dragState.dragVelocity.current.x) < 0.5 && Math.abs(dragState.dragVelocity.current.y) < 0.5) {
          groupRef.current.rotation.y += delta * 0.05;
        }
        
        // Spring back X rotation to 0 slowly so the globe stays generally upright automatically
        groupRef.current.rotation.x = THREE.MathUtils.lerp(groupRef.current.rotation.x, 0, delta * 1.5);
      }
      groupRef.current.position.y = THREE.MathUtils.lerp(groupRef.current.position.y, 0, 0.1);
    }
  });

  const handleItemClick = (index) => {
    if (!groupRef.current) return;
    if (selectedIndex === index) { setSelectedIndex(null); return; }
    setSelectedIndex(index);
    const item = items[index];
    const currentY = groupRef.current.rotation.y;
    const diffY = ((item.targetY - currentY + Math.PI) % (Math.PI*2)) - Math.PI;
    const currentX = groupRef.current.rotation.x;
    const diffX = ((item.targetX - currentX + Math.PI) % (Math.PI*2)) - Math.PI;
    setTargetRotation({ x: currentX+diffX, y: currentY+diffY });
  };

  return (
    <group ref={groupRef}>
      {items.map((item, index) => (
        <CarouselItem
          key={index}
          position={item.position}
          rotation={item.rotation}
          title={item.title}
          url={item.url}
          isSelected={selectedIndex === index}
          isAnySelected={selectedIndex !== null}
          onClick={() => handleItemClick(index)}
        />
      ))}
    </group>
  );
};

const SphereCarousel = ({ scrollProgress, onItemSelect, mobileView = false }) => {
  const { isDark } = useTheme();
  const bgColor = isDark ? '#000000' : getComputedStyle(document.documentElement).getPropertyValue('--bg-surface').trim() || '#ffffff';
  const [selectedIndex, setSelectedIndex] = useState(null);
  const [inView, setInView] = useState(true);
  const rootRef = useRef(null);

  // Drag interaction state
  const isDragging = useRef(false);
  const dragDelta = useRef({ x: 0, y: 0 });
  const dragVelocity = useRef({ x: 0, y: 0 });
  const lastPointer = useRef({ x: 0, y: 0 });
  const dragState = { isDragging, dragDelta, dragVelocity };

  // Pause the Canvas frameloop when the sphere scrolls out of view so we stop
  // burning frames on a renderer the user can't see.
  useEffect(() => {
    if (!rootRef.current || typeof IntersectionObserver === 'undefined') return undefined;
    const observer = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { rootMargin: '100px' }
    );
    observer.observe(rootRef.current);
    return () => observer.disconnect();
  }, []);

  const handlePointerDown = (e) => {
    isDragging.current = true;
    lastPointer.current = { x: e.clientX, y: e.clientY };
    dragVelocity.current = { x: 0, y: 0 };
    dragDelta.current = { x: 0, y: 0 };
  };

  const handlePointerMove = (e) => {
    if (!isDragging.current) return;
    const dx = e.clientX - lastPointer.current.x;
    const dy = e.clientY - lastPointer.current.y;
    lastPointer.current = { x: e.clientX, y: e.clientY };
    dragDelta.current = { x: dx, y: dy };
    dragVelocity.current = { x: dx, y: dy };
  };

  const handlePointerUp = () => {
    isDragging.current = false;
    dragDelta.current = { x: 0, y: 0 };
  };

  useEffect(() => {
    if (onItemSelect) onItemSelect(selectedIndex !== null ? SphereData[selectedIndex] : null);
  }, [selectedIndex, onItemSelect]);

  useEffect(() => {
    const handleKeyDown = (e) => { if (e.key === 'Escape') setSelectedIndex(null); };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  return (
    <div ref={rootRef} style={{ width: '100%', height: '100%', position: 'relative', pointerEvents: 'auto', touchAction: 'none' }}>
      <div style={{ position: 'absolute', inset: 0 }}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerLeave={handlePointerUp}
        onPointerCancel={handlePointerUp}
      >
        <GlobeErrorBoundary>
          <Canvas
            camera={{ position: [0, 0, mobileView ? 7 : 10], fov: mobileView ? 50 : 40 }}
            gl={{ alpha: true, antialias: true }}
            style={{ background: 'transparent' }}
            onPointerMissed={() => setSelectedIndex(null)}
            frameloop={inView ? 'always' : 'never'}
          >
            <fog attach="fog" args={[bgColor, 8, 25]} />
            <ambientLight intensity={0.4} />
            <pointLight position={[10, 10, 10]} intensity={1} />
            <pointLight position={[-10, -10, -10]} intensity={0.5} color={isDark ? '#444' : '#ccc'} />
            <pointLight position={[0, -5, 4]} intensity={15} color="#f1d45c" decay={1.5} distance={15} />
            <pointLight position={[0, -2, 2]} intensity={2} color="#f1d45c" />
            <Float speed={selectedIndex !== null ? 0 : 1} rotationIntensity={selectedIndex !== null ? 0 : 0.2} floatIntensity={selectedIndex !== null ? 0 : 0.2}>
              <React.Suspense fallback={null}>
                <CarouselGroup radius={3.2} scrollProgress={scrollProgress} selectedIndex={selectedIndex} setSelectedIndex={setSelectedIndex} dragState={dragState} />
              </React.Suspense>
            </Float>
          </Canvas>
        </GlobeErrorBoundary>
      </div>
    </div>
  );
};

export default SphereCarousel;
