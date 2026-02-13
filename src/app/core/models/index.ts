/**
 * Library Model
 */
export interface Library {
  id: string;
  name: string;
  description: string;
  icon: string;
  features: string[];
  version: string;
  status: 'stable' | 'beta' | 'alpha';
  documentation?: {
    overview?: string;
    gettingStarted?: string;
    apiReference?: string;
  };
}

/**
 * Feature Model
 */
export interface Feature {
  icon: string;
  title: string;
  description: string;
}

/**
 * Documentation Page Model
 */
export interface DocumentationPage {
  id: string;
  title: string;
  description?: string;
  content: string;
  libraryId?: string;
  order?: number;
  children?: DocumentationPage[];
}
