import type { WorkProject } from '../types';
import { work01 } from './work-01';
import { cocaCola } from './coca-cola';
import { iykyk } from './iykyk';
import { rewind } from './rewind';
import { nodusRacing } from './nodus-racing';
import { superbloom } from './superbloom';
import { porte } from './porte';
import { work02 } from './work-02';
import { work03 } from './work-03';
import { work04 } from './work-04';
import { work05 } from './work-05';
import { work06 } from './work-06';
import { film01 } from './film-01';
import { crimsonRonin } from './crimson-ronin';
import { rise } from './rise';
import { sandwave } from './sandwave';
import { misty } from './misty';
import { monolith } from './monolith';
import { film02 } from './film-02';
import { film03 } from './film-03';
import { film04 } from './film-04';
import { film05 } from './film-05';
import { film06 } from './film-06';

/**
 * Add new project modules above and include them here.
 * Any project in this list can be placed in Selected Work or Other Works by ID.
 */
export const ALL_PROJECTS: WorkProject[] = [
  cocaCola,
  work01,
  iykyk,
  rewind,
  nodusRacing,
  superbloom,
  porte,
  work02,
  work03,
  work04,
  work05,
  work06,
  film01,
  crimsonRonin,
  rise,
  sandwave,
  misty,
  monolith,
  film02,
  film03,
  film04,
  film05,
  film06,
];

export const PROJECTS_BY_ID: Record<string, WorkProject> = Object.fromEntries(
  ALL_PROJECTS.map((project) => [project.id, project])
);
