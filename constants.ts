import { Project, SocialLink } from './types';

export const NAV_LINKS = [
  { label: 'Work', href: '#work' },
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Contact', href: '#contact' },
];

export const PROJECTS: Project[] = [
  {
    id: '01',
    title: 'Aether DEX',
    category: 'DeFi Protocol',
    description: 'A next-generation decentralized exchange featuring concentrated liquidity and gas-optimized smart contracts on Arbitrum.',
    tech: ['Solidity', 'React', 'The Graph', 'Wagmi'],
    image: 'https://picsum.photos/800/600?grayscale&blur=2',
    link: '#'
  },
  {
    id: '02',
    title: 'Nebula DAO',
    category: 'Governance System',
    description: 'On-chain governance infrastructure for decentralized autonomous organizations with quadratic voting mechanisms.',
    tech: ['TypeScript', 'Ethereum', 'IPFS', 'Next.js'],
    image: 'https://picsum.photos/800/601?grayscale&blur=2',
    link: '#'
  },
  {
    id: '03',
    title: 'Cipher Wallet',
    category: 'Web3 Infrastructure',
    description: 'Non-custodial browser extension wallet supporting account abstraction (ERC-4337) and social recovery.',
    tech: ['Rust', 'WASM', 'React', 'Tailwind'],
    image: 'https://picsum.photos/800/602?grayscale&blur=2',
    link: '#'
  }
];

export const SKILLS_DATA = [
  {
    category: "Core / Languages",
    items: ["TypeScript", "Rust", "Solidity", "Python", "Go", "C++"]
  },
  {
    category: "Frontend / UI",
    items: ["React.js", "Next.js", "Tailwind CSS", "Three.js", "Framer Motion", "WebGL"]
  },
  {
    category: "Web3 / Blockchain",
    items: ["Hardhat", "Foundry", "Ethers.js", "Wagmi", "IPFS", "The Graph"]
  },
  {
    category: "Backend / Infra",
    items: ["Node.js", "PostgreSQL", "Docker", "AWS", "Redis", "CI/CD"]
  }
];

export const SOCIALS: SocialLink[] = [
  { name: 'Github', url: '#', icon: 'simple-icons:github' },
  { name: 'LinkedIn', url: '#', icon: 'simple-icons:linkedin' },
  { name: 'Twitter', url: '#', icon: 'simple-icons:twitter' },
];