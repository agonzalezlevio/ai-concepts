import type { ReactNode } from 'react';
import type { PartId } from '../data/outline';
import { Typewriter } from './Typewriter';
import { WindowView } from './WindowView';
import { RobotArm } from './RobotArm';
import { Engine } from './Engine';
import { Gate } from './Gate';

export const scenes: Record<PartId, () => ReactNode> = {
  model: Typewriter,
  context: WindowView,
  actions: RobotArm,
  system: Engine,
  safety: Gate,
};
