
export enum AnimationState {
  YOU = 'YOU',
  ARE = 'ARE',
  WELCOME = 'WELCOME',
  FINALE = 'FINALE'
}

export type Theme = 'dark' | 'light';

export type View = 'home' | 'about' | 'services' | 'pricing' | 'careers' | 'contact' | 'how-it-works' | 'projects' | 'team' | 'start-project' | 'free-mvp' | 'service-detail';

export interface Service {
  id: string;
  title: string;
  desc: string;
  details: string[];
}

export interface ParticleProps {
  x: number;
  y: number;
  targetX: number;
  targetY: number;
  color: string;
  size: number;
  originX: number;
  originY: number;
  friction: number;
  ease: number;
}
