const FIRST_NAMES = ['Ravi','Ghanshyam','Rahul','Shahrukh','rajneesh','Saurav','Grace','Henry','Isla','Jack','Kara','Liam','Maya','Noah','Olivia','Paul','Quinn','Rose','Sam','Tara','Uma','Victor','Wendy','Xander','Yara','Zoe','Aiden','Bella','Carlos','Diana'];
const LAST_NAMES = ['Ranjan','Jha','Kumar','Khan','Rao','','Miller','Davis','Wilson','Moore','Taylor','Anderson','Thomas','Jackson','White','Harris','Martin','Thompson','Young','Walker','Scott','Hall','Allen','King','Wright','Lopez','Hill','Green','Adams','Baker'];
const DEPARTMENTS = ['Engineering','Marketing','Sales','Finance','HR','Product','Design','Operations','Legal','Support'];
const ROLES = ['Manager','Senior','Junior','Lead','Director','Analyst','Specialist','Coordinator','Executive','Associate'];
const STATUSES = ['Active','Inactive','On Leave','Remote','Contractor'];
const CITIES = ['Delhi','Noida','Patna','Bhopal','Ranchi','Sydney','Toronto','Dhanbad','Dubai','Mumbai','Seoul','Amsterdam','Meerut','Zurich','Barcelona'];

function randomInt(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function randomItem(arr) {
  return arr[Math.floor(Math.random() * arr.length)];
}

function randomEmail(first, last) {
  const domains = ['company.com', 'corp.io', 'enterprise.net', 'global.org'];
  return `${first.toLowerCase()}.${last.toLowerCase()}@${randomItem(domains)}`;
}

function randomDate(start, end) {
  const d = new Date(start.getTime() + Math.random() * (end.getTime() - start.getTime()));
  return d.toISOString().split('T')[0];
}

export function generateData(count = 10000) {
  const rows = [];
  for (let i = 0; i < count; i++) {
    const first = randomItem(FIRST_NAMES);
    const last = randomItem(LAST_NAMES);
    rows.push({
      id: i + 1,
      name: `${first} ${last}`,
      email: randomEmail(first, last),
      department: randomItem(DEPARTMENTS),
      role: randomItem(ROLES),
      salary: randomInt(40000, 180000),
      age: randomInt(22, 65),
      experience: randomInt(0, 30),
      performance: parseFloat((Math.random() * 4 + 1).toFixed(1)),
      city: randomItem(CITIES),
      status: randomItem(STATUSES),
      startDate: randomDate(new Date(2010, 0, 1), new Date(2024, 11, 31)),
      projects: randomInt(1, 50),
    });
  }
  return rows;
}

export const COLUMNS = [
  { key: 'id', label: 'ID', type: 'number', width: 70, sortable: true, editable: false },
  { key: 'name', label: 'Name', type: 'text', width: 160, sortable: true, editable: true },
  { key: 'email', label: 'Email', type: 'text', width: 220, sortable: true, editable: true },
  { key: 'department', label: 'Department', type: 'text', width: 130, sortable: true, editable: true },
  { key: 'role', label: 'Role', type: 'text', width: 120, sortable: true, editable: true },
  { key: 'city', label: 'City', type: 'text', width: 120, sortable: true, editable: true },
  { key: 'status', label: 'Status', type: 'text', width: 110, sortable: true, editable: true },
  { key: 'salary', label: 'Salary ($)', type: 'number', width: 110, sortable: true, editable: true },
  { key: 'age', label: 'Age', type: 'number', width: 70, sortable: true, editable: true },
  { key: 'experience', label: 'Exp (yrs)', type: 'number', width: 90, sortable: true, editable: true },
  { key: 'performance', label: 'Perf (/5)', type: 'number', width: 90, sortable: true, editable: true },
  { key: 'projects', label: 'Projects', type: 'number', width: 90, sortable: true, editable: true },
  { key: 'startDate', label: 'Start Date', type: 'text', width: 110, sortable: true, editable: true },
];
