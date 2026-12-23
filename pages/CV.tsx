import React from 'react';

interface Entry {
  date: string;
  title: string;
  detail?: string;
  link?: { label: string; url: string };
}

const SECTIONS: { heading: string; entries: Entry[] }[] = [
  {
    heading: 'Research Positions',
    entries: [
      { date: '2023 – present', title: 'Postdoctoral Research Associate', detail: 'Princeton University' },
      { date: '2021', title: 'Visiting Scholar', detail: 'Università di Milano' },
      { date: '2017', title: 'Undergraduate Researcher', detail: 'KICP and Enrico Fermi Institute, University of Chicago' },
      { date: '2016', title: 'Visiting Researcher', detail: 'Max-Planck-Institut für Gravitationsphysik' },
    ],
  },
  {
    heading: 'Education',
    entries: [
      {
        date: '2019 – 2023', title: 'DPhil in Astrophysics', detail: 'University of Oxford',
        link: { label: 'Thesis', url: 'https://ora.ox.ac.uk/objects/uuid:9a3d952d-6867-4d38-a523-9480daaf471e' },
      },
      {
        date: '2018 – 2019', title: 'MSc by Research (Distinction)', detail: 'University of Manchester',
        link: { label: 'Thesis', url: 'https://research.manchester.ac.uk/en/studentTheses/development-of-cryogenic-systems-for-cmb-polarization-observation' },
      },
      { date: '2014 – 2018', title: 'BSc (Joint Honours) Physics and Philosophy', detail: 'King’s College London' },
      { date: '2016 – 2017', title: 'Student at Large', detail: 'University of Chicago' },
    ],
  },
  {
    heading: 'Selected Honours & Grants',
    entries: [
      { date: '2025 – present', title: 'Simons Foundation Grant', detail: 'Named project personnel' },
      { date: '2023 – present', title: 'Princeton Physics Fellowship' },
      { date: '2024 – 2025', title: 'Equity, Diversity and Inclusion Fellowship', detail: 'Princeton University' },
      { date: '2019 – 2023', title: 'Kavli/IPMU Fellowship', detail: 'University of Oxford' },
      { date: '2018', title: 'European Space Agency Award', detail: 'First prize, Technology Transfer and Innovation' },
      { date: '2016', title: 'Broadening Horizons Award', detail: 'King’s College London' },
      { date: '2015', title: 'International Youth Leadership Program Award', detail: 'First-prize team project, Beijing Normal University' },
    ],
  },
  {
    heading: 'Leadership & Collaborations',
    entries: [
      { date: '2019 – present', title: 'Simons Observatory', detail: 'Co-lead of the B-mode Science Working Group, the SAT initial science observation analysis, and the Junior Member Organization' },
      { date: '2019 – present', title: 'LiteBIRD', detail: 'Foregrounds and instrumental systematics' },
      { date: '2022 – present', title: 'European Low Frequency Survey', detail: 'Mission design' },
      { date: '2026 – present', title: 'Rubin/LSST Dark Energy Science Collaboration', detail: 'Weak lensing and large-scale structure' },
      { date: '2018 – 2023', title: 'QUBIC', detail: 'Cryogenic instrumentation' },
    ],
  },
  {
    heading: 'Research Advising & Mentoring',
    entries: [
      { date: 'Sep 2023 – present', title: 'Yiqi Andrew Liu', detail: 'Graduate student, Princeton University' },
      { date: 'Sep 2024 – Sep 2026', title: 'Claire Rigouzzo', detail: 'Graduate student, King’s College London' },
      { date: 'Sep 2025 – Jun 2026', title: 'Teodor Grosu', detail: 'Senior thesis, Princeton University' },
      { date: 'Aug – Dec 2025', title: 'Heidi Gubser', detail: 'Junior paper, Princeton University' },
      { date: '2021 – present', title: 'Career mentoring', detail: 'Graduate and undergraduate students at the Simons Observatory, Princeton, and Oxford' },
    ],
  },
  {
    heading: 'Teaching',
    entries: [
      {
        date: '2026', title: 'Invited Lecturer', detail: 'CMB Summer School, Flatiron Institute',
        link: { label: 'Website', url: 'https://www.simonsfoundation.org/events/cmb-summer-school-2026/' },
      },
      { date: '2025, 2026', title: 'Guest Lecturer', detail: 'AST 203, Princeton University' },
      { date: '2024, 2025', title: 'Lecturer', detail: 'Hands-on CMB analysis tutorials, Simons Observatory meetings' },
      { date: '2021 – 2023', title: 'Physics Tutor', detail: 'St Peter’s College, Oxford' },
    ],
  },
  {
    heading: 'Professional Activities',
    entries: [
      { date: '2021 – present', title: 'Journal Referee', detail: 'A&A, JCAP, MNRAS, Physics of the Dark Universe' },
      { date: '2025', title: 'Proposal Reviewer', detail: 'National Science Foundation' },
      { date: '2025, 2026', title: 'Lead Organizer', detail: 'Simons Observatory SAT Analysis Hackathons, Princeton' },
      { date: '2023 – present', title: 'Organizer', detail: 'Weekly Cosmology Lunch, Princeton' },
      { date: '2021 – 2023', title: 'Organizer', detail: 'Weekly BIPAC Cosmology Meetings, Oxford' },
      { date: '2022', title: 'Lead Organizer', detail: 'Simons Observatory B-mode Working Group Meeting, Oxford' },
    ],
  },
];

const CV: React.FC = () => (
  <div className="max-w-6xl mx-auto px-6 pt-32 pb-16 animate-fade-in">
    <h1 className="text-4xl font-serif text-stone-900 mb-16">Curriculum Vitae</h1>

    <div className="max-w-4xl space-y-14">
      {SECTIONS.map((section) => (
        <section key={section.heading}>
          <h2 className="text-2xl font-serif text-stone-900 border-b border-stone-200 pb-3 mb-6">{section.heading}</h2>
          <ul className="space-y-4">
            {section.entries.map((entry) => (
              <li key={`${entry.date}-${entry.title}`} className="flex flex-col md:flex-row md:items-baseline gap-1 md:gap-8">
                <span className="text-sm font-mono text-stone-500 md:w-44 flex-shrink-0">{entry.date}</span>
                <p className="text-stone-600">
                  <span className="font-medium text-stone-900">{entry.title}</span>
                  {entry.detail && <>, {entry.detail}</>}
                  {entry.link && (
                    <>
                      {' '}
                      <a
                        href={entry.link.url}
                        target="_blank"
                        rel="noreferrer"
                        className="text-sm underline underline-offset-4 decoration-1 text-stone-500 hover:text-stone-900 transition-colors"
                      >
                        {entry.link.label}
                      </a>
                    </>
                  )}
                </p>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  </div>
);

export default CV;
