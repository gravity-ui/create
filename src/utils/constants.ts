export const DEFAULT_NPM_REGISTRY = 'https://registry.npmjs.org/';
export const MINIMUM_NODE_VERSION = '22';
export const DEFAULT_NODE_VERSION = '24';
export const SUPPORTED_NODE_VERSIONS = [MINIMUM_NODE_VERSION, DEFAULT_NODE_VERSION] as const;

export type NodeVersion = (typeof SUPPORTED_NODE_VERSIONS)[number];
