import { dhere } from './project-dhere';
import { picturePortal } from './project-picture-portal';
import { travelload } from './project-travelload';
import { wishwash } from './project-wishwash';
import type { Project } from './types';

/** 대표 프로젝트를 먼저 두고, 나머지는 최신순 */
export const projects: Project[] = [picturePortal, travelload, dhere, wishwash];
