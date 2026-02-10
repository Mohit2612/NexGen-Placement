
import React, { Suspense, useRef, useState, useEffect, useMemo, memo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Points, PointMaterial, Stars, Float, MeshDistortMaterial, Environment } from '@react-three/drei';
import * as THREE from 'three';
import { Hero } from './components/Hero';
import { PlacementRedefined } from './components/PlacementRedefined';
import { Services } from './components/Services';
import { WhyChooseUs } from './components/WhyChooseUs';
import { ProvenPlacements } from './components/ProvenPlacements';
import { Trust } from './components/Trust';
import { Testimonials } from './components/Testimonials';
import { FAQ } from './components/FAQ';
import { CTA } from './components/CTA';
import { Footer } from './components/Footer';
import { Navbar } from './components/Navbar';
import { ReferAndEarn } from './components/ReferAndEarn';
import { Dashboard } from './components/Dashboard';
import { AboutPage } from './components/AboutPage';
import { OurEdge } from './components/OurEdge';
import { ServicesPage } from './components/ServicesPage';
import { CareerGuidancePage } from './components/CareerGuidancePage';
import { ResumeMarketingPage } from './components/ResumeMarketingPage';
import { InterviewPrepPage } from './components/InterviewPrepPage';
import { OnboardingCompliancePage } from './components/OnboardingCompliancePage';

const Group = 'group' as any;
const AmbientLight = 'ambientLight' as any;
const PointLight = 'pointLight' as any;
const SpotLight = 'spotLight' as any;

// Memoized 3D Object to prevent re-renders
const FloatingObject = memo(({ position, color, type }: { position: [number, number, number], color: string, type: 'torus' | 'cube' | 'sphere' }) => {
  const meshRef = useRef<THREE.Mesh>(null!);
  
  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    if (meshRef.current) {
      meshRef.current.rotation.x = t * 0.1;
      meshRef.current.rotation.y = t * 0.15;
      meshRef.current.position.y = position[1] + Math.sin(t * 0.3 + position[0]) * 0.3;
    }
  });

  return (
    <Float speed={1} rotationIntensity={0.5} floatIntensity={0.5}>
      <mesh ref={meshRef} position={position}>
        {type === 'torus' && <torusKnotGeometry args={[0.5, 0.1, 64, 8]} />}
        {type === 'cube' && <boxGeometry args={[0.7, 0.7, 0.7]} />}
        {type === 'sphere' && <sphereGeometry args={[0.5, 16, 16]} />}
        
        <MeshDistortMaterial
          color={color}
          speed={1.5}
          distort={0.2}
          radius={1}
          metalness={0.8}
          roughness={0.2}
          transparent
          opacity={0.3}
        />
      </mesh>
    </Float>
  );
});

// Reduced particle count for performance
const ParticleBackground: React.FC = () => {
  const ref = useRef<THREE.Points>(null!);
  
  useFrame((state, delta) => {
    if (ref.current) {
      ref.current.rotation.y -= delta / 50;
    }
  });

  const positions = useMemo(() => {
    const count = 1500; // Reduced from 4000
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const r = 25;
      const theta = 2 * Math.PI * Math.random();
      const phi = Math.acos(2 * Math.random() - 1);
      arr[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      arr[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      arr[i * 3 + 2] = r * Math.cos(phi);
    }
    return arr;
  }, []);

  return (
    <Group rotation={[0, 0, Math.PI / 4]}>
      <Points ref={ref} positions={positions} stride={3} frustumCulled={false}>
        <PointMaterial
          transparent
          color="#4f46e5"
          size={0.03}
          sizeAttenuation={true}
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </Points>
    </Group>
  );
};

const BackgroundScene = memo(() => {
  return (
    <div className="fixed inset-0 z-[-1] pointer-events-none overflow-hidden">
      <Canvas 
        shadows={false} // Disable shadows for performance
        dpr={[1, 1.5]} // Limit pixel ratio to prevent lag on high-res screens
        gl={{ 
          antialias: false, 
          powerPreference: "high-performance",
          alpha: true 
        }} 
        camera={{ position: [0, 0, 10], fov: 60 }}
      >
        <Suspense fallback={null}>
          <ParticleBackground />
          <FloatingObject position={[5, 3, -6]} color="#3b5998" type="torus" />
          <FloatingObject position={[-6, -4, -10]} color="#8362b0" type="cube" />
          
          <Stars radius={50} depth={20} count={1000} factor={2} saturation={0} fade speed={0.5} />
          
          <AmbientLight intensity={0.4} />
          <PointLight position={[-10, -10, -10]} intensity={1} color="#4f46e5" />
          <Environment preset="night" />
        </Suspense>
      </Canvas>
      <div className="absolute inset-0 bg-gradient-to-b from-[#030014] via-transparent to-[#030014]" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(59,89,152,0.03)_0%,transparent_100%)]" />
    </div>
  );
});

export default function App() {
  const [currentPage, setCurrentPage] = useState<'home' | 'refer' | 'dashboard' | 'about' | 'edge' | 'services' | 'career-guidance' | 'resume-marketing' | 'interview-prep' | 'onboarding-compliance'>('home');

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' }); // Removed 'smooth' to prevent scroll-blocking lag during navigation
  }, [currentPage]);

  return (
    <div className="relative min-h-screen bg-[#030014] overflow-x-hidden selection:bg-blue-500/30 selection:text-white font-['Inter']">
      <BackgroundScene />
      <Navbar onNavigate={(page: any) => setCurrentPage(page)} />
      
      <main className="relative z-10 w-full">
        {currentPage === 'home' ? (
          <>
            <Hero />
            <PlacementRedefined />
            <Services />
            <WhyChooseUs />
            <ProvenPlacements />
            <Trust />
            <Testimonials />
            <FAQ />
            <CTA />
          </>
        ) : currentPage === 'refer' ? (
          <ReferAndEarn onNavigate={(page: any) => setCurrentPage(page)} />
        ) : currentPage === 'dashboard' ? (
          <Dashboard onNavigate={(page: any) => setCurrentPage(page)} />
        ) : currentPage === 'about' ? (
          <AboutPage onNavigate={(page: any) => setCurrentPage(page)} />
        ) : currentPage === 'edge' ? (
          <OurEdge onNavigate={(page: any) => setCurrentPage(page)} />
        ) : currentPage === 'services' ? (
          <ServicesPage onNavigate={(page: any) => setCurrentPage(page)} />
        ) : currentPage === 'career-guidance' ? (
          <CareerGuidancePage onNavigate={(page: any) => setCurrentPage(page)} />
        ) : currentPage === 'resume-marketing' ? (
          <ResumeMarketingPage onNavigate={(page: any) => setCurrentPage(page)} />
        ) : currentPage === 'interview-prep' ? (
          <InterviewPrepPage onNavigate={(page: any) => setCurrentPage(page)} />
        ) : (
          <OnboardingCompliancePage onNavigate={(page: any) => setCurrentPage(page)} />
        )}
      </main>

      <Footer onNavigate={(page: any) => setCurrentPage(page)} />
    </div>
  );
}
