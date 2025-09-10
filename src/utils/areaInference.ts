import { Area } from '../types';

export const inferArea = (x: number, y: number): Area => {
  // x and y are normalized coordinates (0-1)
  // Adjusted for horse facing left in the image
  
  // Vertical zones (y-axis) - adjusted for actual horse position
  const isUpperBody = y < 0.35;  // Back, withers, top of neck
  const isMidBody = y >= 0.35 && y < 0.65;  // Main body, shoulder, hip
  const isLowerBody = y >= 0.65;  // Legs
  
  // Horizontal zones (x-axis) - horse facing left
  const isHead = x < 0.25;  // Head area (left side)
  const isFront = x >= 0.25 && x < 0.45;  // Neck, shoulder, front legs
  const isMidSection = x >= 0.45 && x < 0.65;  // Barrel, withers
  const isRear = x >= 0.65;  // Hip, hindquarters, rear legs
  
  // Head region (far left)
  if (isHead) {
    if (y < 0.4) return 'head';
    if (y < 0.6) return 'neck';
    // Front legs if lower
    if (y < 0.75) return 'knee';
    if (y < 0.85) return 'forearm';
    if (y < 0.92) return 'fetlock';
    return 'hoof';
  }
  
  // Front section (neck, shoulder, front legs)
  if (isFront) {
    if (isUpperBody) {
      if (x < 0.35) return 'neck';
      return 'withers';
    }
    if (isMidBody) {
      return 'shoulder';
    }
    // Front legs
    if (y < 0.75) return 'knee';
    if (y < 0.82) return 'forearm';
    if (y < 0.9) return 'fetlock';
    if (y < 0.95) return 'pastern';
    return 'hoof';
  }
  
  // Middle body section
  if (isMidSection) {
    if (isUpperBody) return 'withers';
    if (isMidBody) return 'barrel';
    // No legs directly under barrel in this view
    return 'barrel';
  }
  
  // Rear section (hip, hindquarters, rear legs)
  if (isRear) {
    if (isUpperBody) {
      return 'hip';
    }
    if (isMidBody) {
      if (x > 0.75) return 'stifle';
      return 'hip';
    }
    // Rear legs
    if (y < 0.72) return 'gaskin';
    if (y < 0.78) return 'hock';
    if (y < 0.88) return 'gaskin';
    if (y < 0.92) return 'fetlock';
    if (y < 0.96) return 'pastern';
    return 'hoof';
  }
  
  // Default fallback
  return 'barrel';
};

export const AVAILABLE_TAGS = [
  'toes-in',
  'toes-out',
  'over at knee',
  'back at knee',
  'weak hocks',
  'good shoulder',
  'straight walk',
  'offset knees',
  'bench knees',
  'long pasterns',
  'short pasterns',
  'upright pasterns',
  'sickle hocks',
  'cow hocks',
  'good bone',
  'light bone',
  'tied in below knee',
  'well balanced',
  'long backed',
  'short backed',
  'high withers',
  'low withers',
  'good hip',
  'narrow chest',
  'wide chest',
];