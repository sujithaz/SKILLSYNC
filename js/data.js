// All figures here are SAMPLE DATA for the demo. Replace with real data / an API later.
const ROLES = {
  student: {label:'Student', tag:'Your Learning Guide', greet:"Welcome! Let's discover your skills!", pitch:'Pick a job role, see your skill match and find courses for what is missing.', who:'Full name'},
  institute: {label:'Institute', tag:'Your Academic Partner', greet:"Welcome! Let's improve your programmes!", pitch:'Add courses, map them to skills and see which job roles they cover.', who:'Institute name'},
  government: {label:'Government', tag:'Your Data Partner', greet:"Welcome! Let's build a skilled Maharashtra!", pitch:'Compare industry demand with training seats, district by district.', who:'Officer name'}
};
const JOBS = {
  'Data Analyst':['Excel','SQL','Python','Statistics','Power BI'],
  'Web Developer':['HTML','CSS','JavaScript','React','Git'],
  'EV Technician':['Electrical basics','Battery systems','Motor controllers','Diagnostics','Safety'],
  'CNC Operator':['Blueprint reading','CNC programming','Measurement','Machine setup','Safety'],
  'Digital Marketer':['SEO','Social media','Content writing','Analytics','Excel']
};
const SEED_COURSES = [
  {name:'Data Skills Foundation',district:'Pune',skills:['Excel','SQL','Statistics'],weeks:12,seats:60},
  {name:'Python for Analysis',district:'Mumbai',skills:['Python','Power BI'],weeks:8,seats:40},
  {name:'Frontend Web Development',district:'Nagpur',skills:['HTML','CSS','JavaScript','Git'],weeks:16,seats:45},
  {name:'React Bootcamp',district:'Pune',skills:['React','JavaScript'],weeks:6,seats:30},
  {name:'EV Service Certificate',district:'Pune',skills:['Electrical basics','Battery systems','Safety'],weeks:14,seats:35},
  {name:'CNC Machining',district:'Chhatrapati Sambhajinagar',skills:['Blueprint reading','CNC programming','Measurement','Machine setup'],weeks:20,seats:50},
  {name:'Digital Marketing Basics',district:'Nashik',skills:['SEO','Social media','Content writing'],weeks:8,seats:55}
];
// Sample yearly openings per district and job role
const DEMAND = {
  'Pune':{'Data Analyst':120,'Web Developer':140,'EV Technician':110,'CNC Operator':70,'Digital Marketer':50},
  'Mumbai':{'Data Analyst':160,'Web Developer':150,'EV Technician':50,'CNC Operator':20,'Digital Marketer':120},
  'Nagpur':{'Data Analyst':50,'Web Developer':60,'EV Technician':40,'CNC Operator':45,'Digital Marketer':30},
  'Nashik':{'Data Analyst':30,'Web Developer':35,'EV Technician':55,'CNC Operator':65,'Digital Marketer':40},
  'Chhatrapati Sambhajinagar':{'Data Analyst':25,'Web Developer':30,'EV Technician':60,'CNC Operator':90,'Digital Marketer':25}
};
