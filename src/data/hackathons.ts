export type HackathonOutcome = 'winner' | 'runner-up' | 'participant';

export type Hackathon = {
  name: string;
  description: string;
  date: string;
  outcome: HackathonOutcome;
  tech: string[];
};

export const hackathons: Hackathon[] = [
  {
    name: 'AI Hack',
    description:
      'Built an AI-powered solution addressing real-world civic infrastructure challenges. Focused on computer vision and automated reporting pipelines.',
    date: '2082',
    outcome: 'winner',
    tech: ['Python', 'YOLOv8', 'OpenCV', 'FastAPI'],
  },
  {
    name: 'Superteam Nepal Startup Pokhara',
    description:
      'Selected among Top 20 from 600+ applicants. Collaborated on TRUVA, a Web3 trust and reputation platform built on Solana with on-chain attestations and reputation scoring.',
    date: '2083',
    outcome: 'winner',
    tech: ['Next.js', 'TypeScript', 'Rust', 'Solana'],
  },
  {
    name: 'Web3 Bounty — Superteam Nepal',
    description:
      'Participated in multiple bounty programs organized by Superteam Nepal, delivering smart contract solutions and decentralized application components.',
    date: '2083',
    outcome: 'runner-up',
    tech: ['Solana', 'Rust', 'React', 'IPFS'],
  },
  {
    name: 'Civic Tech Hackathon',
    description:
      'Built GovFund Nepal — a blockchain-based government budget transparency platform recording allocations and milestones on-chain for public accountability.',
    date: '2082',
    outcome: 'participant',
    tech: ['React', 'Node.js', 'MongoDB', 'Solana'],
  },
  {
    name: 'Innovation League',
    description:
      'Developed a decentralized citizen complaint system (Civic Complaint Box) with IPFS document storage and Solana-based community voting.',
    date: '2082',
    outcome: 'participant',
    tech: ['Next.js', 'React', 'IPFS', 'Solana'],
  },
];
