export type HackathonOutcome = 'winner' | 'runner-up' | 'participant';

export type Hackathon = {
  name: string;
  description: string;
  date: string;
  outcome: HackathonOutcome;
  tech: string[];
};

export const hackathons: Hackathon[] = [
  // {
  //   name: 'AI Hack',
  //   description:
  //     'Built an AI-powered solution addressing real-world civic infrastructure challenges. Focused on computer vision and automated reporting pipelines.',
  //   date: '2082',
  //   outcome: 'winner',
  //   tech: ['Python', 'YOLOv8', 'OpenCV', 'FastAPI'],
  // },
  // {
  //   name: 'Superteam Nepal Startup Pokhara',
  //   description:
  //     'Selected among Top 20 from 600+ applicants. Collaborated on TRUVA, a trust and reputation platform with attestations and reputation scoring.',
  //   date: '2083',
  //   outcome: 'winner',
  //   tech: ['Next.js', 'TypeScript', 'Rust'],
  // },
  // {
  //   name: 'Superteam Nepal Bounty Program',
  //   description:
  //     'Participated in multiple bounty programs organized by Superteam Nepal, delivering software solutions and application components.',
  //   date: '2083',
  //   outcome: 'runner-up',
  //   tech: ['Rust', 'React'],
  // },
  // {
  //   name: 'Civic Tech Hackathon',
  //   description:
  //     'Built GovFund Nepal, a government budget transparency platform recording allocations and milestones for public accountability.',
  //   date: '2082',
  //   outcome: 'participant',
  //   tech: ['React', 'Node.js', 'MongoDB'],
  // },
  // {
  //   name: 'Innovation League',
  //   description:
  //     'Developed a citizen complaint system (Civic Complaint Box) with document storage and community voting.',
  //   date: '2082',
  //   outcome: 'participant',
  //   tech: ['Next.js', 'React'],
  // },
];
