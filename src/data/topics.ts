/** The four research areas, in page order. Publications point here by `topic`. */
export const topics = [
  {
    id: 'gpu-architecture',
    title: 'GPU architecture',
    text: 'Studying memory translation, communication, and system organization for large-scale GPU platforms.',
  },
  {
    id: 'performance-tooling',
    title: 'GPU performance tooling',
    text: 'Building and evaluating tools that make GPU behavior easier to inspect, instrument, and explain.',
  },
  {
    id: 'simulation',
    title: 'Architecture simulation',
    text: 'Developing simulation workflows for exploring design tradeoffs in modern computer architecture.',
  },
  {
    id: 'ml-for-architecture',
    title: 'ML for Architecture',
    text: 'Using machine learning and AI assistants to help architects analyze and design hardware.',
  },
] as const;

export type TopicId = (typeof topics)[number]['id'];
