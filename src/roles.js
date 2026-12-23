// Set a public work address here to let candidates apply by email.
// While it is empty, Apply opens the contact form on the home page.
export const applyEmail = '';

export const teams = [
  { id: 'software', name: 'Software engineering' },
  { id: 'machine-learning', name: 'Machine learning' },
  { id: 'design', name: 'Design' },
  { id: 'product', name: 'Product' },
];

// `location` is shown under each role title. Leave it empty to show "Location to be confirmed".
export const roles = [
  {
    id: 'software-engineer-frontend',
    team: 'software',
    title: 'Software Engineer, Frontend',
    location: 'Remote, India',
    summary: 'Build the screens people use to read their blood reports and follow their results over time.',
    work: [
      'Build the health overview, results and trend views in Hemolens.',
      'Make charts and ranges clear on a phone, with a keyboard and with a screen reader.',
      'Work with design to test whether people understand what they’re seeing.',
    ],
    helps: ['Strong TypeScript and React.', 'Experience with data-heavy or interactive interfaces.', 'Care for accessibility and performance.'],
  },
  {
    id: 'software-engineer-backend',
    team: 'software',
    title: 'Software Engineer, Backend',
    location: 'Remote, India',
    summary: 'Build the services that receive a report, read it reliably and keep it private.',
    work: [
      'Improve how we extract and parse markers from PDFs and photos.',
      'Design storage and APIs that treat health information with care.',
      'Add the monitoring and tests that catch a misread value early.',
    ],
    helps: ['Experience with APIs in Python or TypeScript.', 'A good understanding of security and privacy.', 'Interest in messy, real-world documents.'],
  },
  {
    id: 'software-engineer-full-stack',
    team: 'software',
    title: 'Software Engineer, Full Stack',
    location: 'Remote, India',
    summary: 'Take features from first idea to release across Hemolens and the rest of the BIONEX platform.',
    work: [
      'Ship complete features, from the data model to the interface.',
      'Build the foundations Record, Pathway and Circle will share with Hemolens.',
      'Help shape how a small team plans, reviews and releases its work.',
    ],
    helps: ['Experience shipping web products end to end.', 'Comfort with an early product that changes often.', 'Clear writing and good judgment about scope.'],
  },
  {
    id: 'ml-engineer-medical-imaging',
    team: 'machine-learning',
    title: 'Machine Learning Engineer, Medical Imaging',
    location: 'Remote, India',
    summary: 'Research models for X-ray, CT and MRI, and show clearly what they looked at.',
    work: [
      'Train and test imaging models on public research datasets.',
      'Build visual explanations that show which areas influenced a result.',
      'Document where each model works and where it fails.',
    ],
    helps: ['Experience with PyTorch and computer vision.', 'Familiarity with DICOM or volumetric data.', 'Careful experiment design.'],
  },
  {
    id: 'ml-engineer-report-understanding',
    team: 'machine-learning',
    title: 'Machine Learning Engineer, Report Understanding',
    location: 'Remote, India',
    summary: 'Turn lab reports in many formats into accurate, structured results.',
    work: [
      'Improve recognition of markers, units and ranges across different labs.',
      'Combine language models with rules that can be checked.',
      'Make uncertain readings visible so people can confirm them.',
    ],
    helps: ['Experience with OCR, document models or NLP.', 'Practical experience with language models.', 'A habit of measuring errors before fixing them.'],
  },
  {
    id: 'ml-engineer-evaluation',
    team: 'machine-learning',
    title: 'Machine Learning Engineer, Evaluation and Safety',
    location: 'Remote, India',
    summary: 'Decide how we know a model is good enough to show someone, and when it isn’t.',
    work: [
      'Build evaluation sets and automated checks for every model we use.',
      'Look for uneven performance across groups, devices and labs.',
      'Work with clinicians to set limits on what the product says.',
    ],
    helps: ['Experience evaluating models in production or research.', 'Solid statistics.', 'Interest in healthcare safety and regulation.'],
  },
  {
    id: 'ui-ux-designer',
    team: 'design',
    title: 'UI/UX Designer',
    location: 'Remote, India',
    summary: 'Make complicated health information easy to read for someone who’s worried about it.',
    work: [
      'Design how results, trends and scans are explained in Hemolens.',
      'Talk to patients and clinicians, then test ideas with them.',
      'Build a design system that every BIONEX product can use.',
    ],
    helps: ['A portfolio of shipped product work.', 'Experience with user research and prototyping.', 'Strong information design and plain language.'],
  },
  {
    id: 'product-manager',
    team: 'product',
    title: 'Product Manager',
    location: 'Remote, India',
    summary: 'Decide what Hemolens should do next, and turn the wider BIONEX vision into a clear plan.',
    work: [
      'Learn what people need before and after an appointment.',
      'Set priorities across engineering, machine learning and design.',
      'Define what a safe, useful release looks like and measure it.',
    ],
    helps: ['Experience leading a product from an early stage.', 'Comfort working with ML and its limits.', 'Knowledge of healthcare, or real interest in learning it.'],
  },
];
