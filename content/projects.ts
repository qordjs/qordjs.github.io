import { dhere } from './project-dhere';
import { picturePortal } from './project-picture-portal';
import { travelload } from './project-travelload';
import { wishwash } from './project-wishwash';
import type { Project } from './types';

/** 최신순 */
export const projects: Project[] = [travelload, picturePortal, dhere, wishwash];
