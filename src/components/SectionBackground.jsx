import { useEffect, useMemo, useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float } from '@react-three/drei';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import * as THREE from 'three';

function useViewportState(ref) {
  const [active, setActive] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const observer = new window.IntersectionObserver(([entry]) => {
      setActive(entry.isIntersecting);
      if (entry.isIntersecting) setMounted(true);
    }, { rootMargin: '180px 0px' });
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [ref]);

  return { active, mounted };
}

function HeroObject() {
  const group = useRef();
  const points = useMemo(() => {
    const positions = new Float32Array(180 * 3);
    for (let i = 0; i < positions.length; i += 3) {
      const radius = 2.4 + Math.random() * 3.8;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      positions[i] = radius * Math.sin(phi) * Math.cos(theta);
      positions[i + 1] = radius * Math.cos(phi);
      positions[i + 2] = radius * Math.sin(phi) * Math.sin(theta) - 2;
    }
    return positions;
  }, []);

  useFrame(({ clock, pointer }) => {
    if (!group.current) return;
    group.current.rotation.y = clock.elapsedTime * 0.12 + pointer.x * 0.2;
    group.current.rotation.x = Math.sin(clock.elapsedTime * 0.28) * 0.12 + pointer.y * 0.1;
    group.current.position.y = Math.sin(clock.elapsedTime * 0.6) * 0.2;
  });

  // Keep the moving mesh in the right-side negative space so it decorates the
  // hero rather than competing with the name.
  return <group ref={group} position={[2.45, -0.12, -0.45]} scale={0.72}>
    <Float speed={1.15} rotationIntensity={0.45} floatIntensity={0.35}>
      <mesh rotation={[0.45, 0.1, 0.25]}>
        <icosahedronGeometry args={[1.45, 2]} />
        <meshStandardMaterial color="#73fbd3" emissive="#185e52" emissiveIntensity={1.2} metalness={0.72} roughness={0.18} wireframe />
      </mesh>
      <mesh scale={0.65}>
        <icosahedronGeometry args={[1.45, 2]} />
        <meshBasicMaterial color="#b7ffe7" transparent opacity={0.12} />
      </mesh>
    </Float>
    <points><bufferGeometry><bufferAttribute attach="attributes-position" array={points} count={points.length / 3} itemSize={3} /></bufferGeometry><pointsMaterial color="#a7ffea" size={0.045} sizeAttenuation transparent opacity={0.72} /></points>
  </group>;
}

function HeroBackground({ active }) {
  return <div className="bg-webgl bg-webgl--hero">{active && <Canvas dpr={[1, 1.5]} camera={{ position: [0, 0, 7], fov: 48 }} gl={{ alpha: true, antialias: true, powerPreference: 'high-performance' }}>
    <ambientLight intensity={0.35} /><pointLight color="#73fbd3" intensity={12} position={[-3, 3, 4]} /><pointLight color="#8ab4ff" intensity={8} position={[3, -2, 2]} /><HeroObject />
  </Canvas>}</div>;
}

function SkillsBackground({ active }) {
  const canvas = useRef();
  const reduce = useReducedMotion();
  useEffect(() => {
    if (!active || !canvas.current || reduce) return undefined;
    const element = canvas.current;
    const context = element.getContext('2d');
    const particles = Array.from({ length: 58 }, () => ({ x: Math.random(), y: Math.random(), z: 0.35 + Math.random() * 0.85, vx: (Math.random() - 0.5) * 0.00022, vy: (Math.random() - 0.5) * 0.00022 }));
    let frame; let width; let height; let ratio;
    const resize = () => { ratio = Math.min(window.devicePixelRatio || 1, 1.5); width = element.clientWidth; height = element.clientHeight; element.width = width * ratio; element.height = height * ratio; context.setTransform(ratio, 0, 0, ratio, 0, 0); };
    const draw = () => {
      context.clearRect(0, 0, width, height);
      particles.forEach((point) => { point.x = (point.x + point.vx * point.z + 1) % 1; point.y = (point.y + point.vy * point.z + 1) % 1; });
      for (let i = 0; i < particles.length; i += 1) for (let j = i + 1; j < particles.length; j += 1) {
        const first = particles[i]; const second = particles[j]; const dx = (first.x - second.x) * width; const dy = (first.y - second.y) * height; const distance = Math.hypot(dx, dy); const limit = 125 * ((first.z + second.z) / 2);
        if (distance < limit) { context.strokeStyle = `rgba(115, 251, 211, ${0.2 * (1 - distance / limit)})`; context.lineWidth = 0.5; context.beginPath(); context.moveTo(first.x * width, first.y * height); context.lineTo(second.x * width, second.y * height); context.stroke(); }
      }
      particles.forEach((point) => { const size = 1 + point.z * 2.4; context.fillStyle = `rgba(${point.z > 0.78 ? '183,255,231' : '138,180,255'}, ${0.28 + point.z * 0.4})`; context.beginPath(); context.arc(point.x * width, point.y * height, size, 0, Math.PI * 2); context.fill(); });
      frame = requestAnimationFrame(draw);
    };
    resize(); draw(); window.addEventListener('resize', resize);
    return () => { cancelAnimationFrame(frame); window.removeEventListener('resize', resize); };
  }, [active, reduce]);
  return <canvas className="skills-canvas" ref={canvas} />;
}

function ExperienceBackground({ sectionRef }) {
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ['start end', 'end start'] });
  const y = useTransform(scrollYProgress, [0, 1], ['18%', '-18%']);
  return <div className="experience-bg">
    <motion.div className="experience-fog experience-fog--one" style={{ y }} />
    <motion.div className="experience-fog experience-fog--two" style={{ y: useTransform(scrollYProgress, [0, 1], ['-10%', '14%']) }} />
    <svg viewBox="0 0 240 1000" preserveAspectRatio="none" className="experience-beam" aria-hidden="true">
      <defs><filter id="beam-blur"><feGaussianBlur stdDeviation="5" /></filter><linearGradient id="beam-gradient" x1="0" x2="1"><stop stopColor="#73fbd3" stopOpacity="0" /><stop offset=".5" stopColor="#73fbd3" /><stop offset="1" stopColor="#8ab4ff" stopOpacity="0" /></linearGradient></defs>
      <path d="M65 0 C 150 150, 18 310, 125 490 S 30 800, 154 1000" fill="none" stroke="url(#beam-gradient)" strokeWidth="15" opacity=".28" filter="url(#beam-blur)" />
      <motion.path d="M65 0 C 150 150, 18 310, 125 490 S 30 800, 154 1000" fill="none" stroke="#b7ffe7" strokeWidth="1.4" strokeLinecap="round" strokeDasharray="120 880" animate={reduce ? {} : { strokeDashoffset: [1000, 0] }} transition={{ duration: 6, repeat: Infinity, ease: 'linear' }} />
    </svg>
  </div>;
}

function ProjectMesh() {
  const mesh = useRef();
  const shapes = useRef();
  const material = useMemo(() => new THREE.ShaderMaterial({ transparent: true, uniforms: { time: { value: 0 } }, vertexShader: 'varying vec2 vUv; void main(){vUv=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0);}', fragmentShader: 'uniform float time; varying vec2 vUv; void main(){ vec2 p=vUv; float a=sin(p.x*8.0+time*.28)*.08; float b=sin(p.y*7.0-time*.22)*.08; vec3 c=vec3(.02,.05,.07); c+=vec3(.14,.72,.58)*smoothstep(.5,.0,length(p-vec2(.25+a,.62+b))); c+=vec3(.2,.34,.75)*smoothstep(.48,.0,length(p-vec2(.73-b,.32+a))); c+=vec3(.8,.24,.34)*smoothstep(.36,.0,length(p-vec2(.56+a,.75-b))); gl_FragColor=vec4(c,.5); }' }), []);
  useFrame(({ clock, pointer }) => { material.uniforms.time.value = clock.elapsedTime; if (mesh.current) mesh.current.rotation.z = pointer.x * 0.025; if (shapes.current) { shapes.current.rotation.y = clock.elapsedTime * 0.12 + pointer.x * 0.22; shapes.current.rotation.x = pointer.y * 0.12; } });
  return <group><mesh ref={mesh} material={material}><planeGeometry args={[14, 8, 1, 1]} /></mesh><group ref={shapes}>{[[[-3, 1, 1], .55, '#b7ffe7'], [[2.8, -1.4, 1.5], .7, '#8ab4ff'], [[1.4, 1.8, .4], .35, '#ffb09e']].map(([position, scale, color], index) => <Float key={index} speed={1 + index * .2} floatIntensity={.45} rotationIntensity={.35}><mesh position={position} scale={scale}><octahedronGeometry args={[1, 1]} /><meshPhysicalMaterial color={color} transparent opacity={.24} roughness={.1} metalness={.75} /></mesh></Float>)}</group></group>;
}

function ProjectsBackground({ active }) { return <div className="bg-webgl bg-webgl--projects">{active && <Canvas dpr={[1, 1.5]} camera={{ position: [0, 0, 5], fov: 52 }} gl={{ alpha: true, antialias: true, powerPreference: 'high-performance' }}><ProjectMesh /></Canvas>}</div>; }

function ContactBackground() {
  const particles = useMemo(() => Array.from({ length: 26 }, (_, index) => ({ left: `${(index * 37) % 101}%`, bottom: `${(index * 53) % 70}%`, '--delay': `${-(index % 9)}s`, '--duration': `${8 + (index % 5)}s` })), []);
  return <div className="contact-bg"><svg className="contact-waves" viewBox="0 0 1440 480" preserveAspectRatio="none"><path className="wave wave--one" d="M0 330 C220 230 400 420 720 315 S1150 210 1440 300 V480 H0Z" /><path className="wave wave--two" d="M0 365 C270 260 470 410 760 345 S1180 270 1440 345 V480 H0Z" /><path className="wave wave--three" d="M0 395 C220 335 510 455 800 375 S1190 320 1440 390 V480 H0Z" /></svg><div className="contact-particles">{particles.map((particle, index) => <i key={index} style={particle} />)}</div></div>;
}

function AboutBackground() {
  return <div className="about-bg">
    <div className="about-grid-plane" />
    <div className="about-wireframe about-wireframe--one" />
    <div className="about-wireframe about-wireframe--two" />
  </div>;
}

export default function SectionBackground({ variant }) {
  const ref = useRef(null); const { active, mounted } = useViewportState(ref);
  const reduce = useReducedMotion();
  const sectionRef = ref;
  return <div ref={ref} className={`section-background section-background--${variant}${active && !reduce ? ' is-active' : ''}`} aria-hidden="true">
    {mounted && variant === 'hero' && <HeroBackground active={active && !reduce} />}
    {mounted && variant === 'about' && <AboutBackground />}
    {mounted && variant === 'skills' && <SkillsBackground active={active} />}
    {mounted && variant === 'experience' && <ExperienceBackground sectionRef={sectionRef} />}
    {mounted && variant === 'projects' && <ProjectsBackground active={active && !reduce} />}
    {mounted && variant === 'contact' && <ContactBackground />}
  </div>;
}
