export const navItems = [
  { key: 'dashboard', label: 'Dashboard', description: 'Overview and metrics', number: '01', to: '/dashboard' },
  { key: 'projects', label: 'Projects', description: 'Roadmaps and owners', number: '02', to: '/projects' },
  { key: 'tasks', label: 'Tasks', description: 'Assignments and due dates', number: '03', to: '/tasks' },
  { key: 'users', label: 'Users', description: 'Team and permissions', number: '04', to: '/users' },
]

export const dashboardMetrics = [
  { label: 'Total Projects', value: '18', note: '+3 this month', accent: 'cyan' },
  { label: 'Completed', value: '91', note: '62% completion', accent: 'green' },
  { label: 'Total Tasks', value: '146', note: '+9 this week', accent: 'teal' },
  { label: 'In Progress', value: '39', note: '8 near due date', accent: 'amber' },
]

export const dashboardStatusStats = [
  { label: 'Todo', value: 27, percent: 19, accent: 'slate' },
  { label: 'In Progress', value: 39, percent: 27, accent: 'amber' },
  { label: 'Review', value: 16, percent: 11, accent: 'rose' },
  { label: 'Done', value: 64, percent: 43, accent: 'green' },
]

export const dashboardProjects = [
  { name: 'Marketing Site Relaunch', status: 'On track', percent: 82, due: 'Mar 20', accent: 'green' },
  { name: 'Mobile App Sync', status: 'Watch', percent: 64, due: 'Mar 18', accent: 'amber' },
  { name: 'Payments API Upgrade', status: 'At risk', percent: 49, due: 'Mar 14', accent: 'rose' },
]

export const dashboardRecentTasks = [
  { task: 'API authentication refresh', owner: 'Maya', priority: 'High', status: 'Review', due: 'Mar 13' },
  { task: 'Client feedback triage', owner: 'Rina', priority: 'Medium', status: 'In Prog.', due: 'Mar 15' },
]

export const deadlines = [
  { title: 'Payments API final review', when: 'Tomorrow', accent: 'rose' },
  { title: 'Client sign-off deck', when: 'Mar 15', accent: 'amber' },
]

export const projectMetrics = [
  { label: 'Total Projects', value: '18', accent: 'cyan' },
  { label: 'Active', value: '11', accent: 'teal' },
  { label: 'On Track', value: '9', accent: 'green' },
  { label: 'At Risk', value: '2', accent: 'rose' },
]

export const projectStatus = { label: 'Portfolio Risk', value: '2 at risk', pill: 'Watchlist', percent: 84 }

export const projectList = [
  { name: 'Marketing Site Relaunch', owner: 'Priya', progress: '82%', status: 'On track', tasks: '23', deadline: 'Mar 20' },
  { name: 'Mobile App Sync', owner: 'Theo', progress: '64%', status: 'Watch', tasks: '31', deadline: 'Mar 18' },
  { name: 'Payments API Upgrade', owner: 'Niko', progress: '49%', status: 'At risk', tasks: '18', deadline: 'Mar 14' },
  { name: 'Analytics Console', owner: 'Ava', progress: '91%', status: 'Final QA', tasks: '12', deadline: 'Mar 23' },
  { name: 'Team Knowledge Base', owner: 'Mina', progress: '56%', status: 'Planning', tasks: '19', deadline: 'Mar 29' },
]

export const milestoneDates = [
  { title: 'Payments review gate', when: 'Tomorrow', accent: 'rose' },
  { title: 'Mobile beta handoff', when: 'Mar 18', accent: 'amber' },
  { title: 'Site content freeze', when: 'Mar 19', accent: 'cyan' },
  { title: 'Analytics release', when: 'Mar 23', accent: 'green' },
]

export const projectResourceMix = [
  { label: 'Engineering allocation', percent: 82, accent: 'cyan' },
  { label: 'Design allocation', percent: 67, accent: 'amber' },
  { label: 'Budget burn', percent: 58, accent: 'green' },
]

export const taskMetrics = [
  { label: 'Todo', value: '27', accent: 'slate' },
  { label: 'In Progress', value: '39', accent: 'amber' },
  { label: 'Review', value: '16', accent: 'rose' },
  { label: 'Done', value: '64', accent: 'green' },
]

export const taskBoard = [
  {
    title: 'Todo',
    count: '27',
    accent: 'slate',
    tasks: [
      { title: 'QA regression checklist', meta: 'Sami · High priority', note: 'Needs planning', due: 'Mar 16' },
      { title: 'Design handoff summary', meta: 'Ira · Medium priority', note: 'Awaiting kickoff', due: 'Mar 19' },
      { title: 'Comment moderation rules', meta: 'Mina · Low priority', note: 'Backlog', due: 'Mar 22' },
    ],
  },
  {
    title: 'In Progress',
    count: '39',
    accent: 'amber',
    tasks: [
      { title: 'Client feedback triage', meta: 'Rina · Medium priority', note: 'Owner active', due: 'Mar 15' },
      { title: 'Dashboard analytics polish', meta: 'Jordan · Medium priority', note: 'Waiting for assets', due: 'Mar 14' },
      { title: 'Role permission matrix', meta: 'Alicia · High priority', note: 'Cross-team review', due: 'Mar 17' },
    ],
  },
  {
    title: 'Review',
    count: '16',
    accent: 'rose',
    tasks: [
      { title: 'API authentication refresh', meta: 'Maya · High priority', note: 'Awaiting approval', due: 'Mar 13' },
      { title: 'Payments API final review', meta: 'Niko · High priority', note: 'Blocking launch', due: 'Tomorrow' },
      { title: 'User import validation', meta: 'Theo · Medium priority', note: 'Needs sign-off', due: 'Mar 16' },
    ],
  },
  {
    title: 'Done',
    count: '64',
    accent: 'green',
    tasks: [
      { title: 'Notification center cleanup', meta: 'Ira · Medium priority', note: 'Shipped', due: 'Mar 11' },
      { title: 'Board filter redesign', meta: 'Jordan · Medium priority', note: 'Merged', due: 'Mar 12' },
      { title: 'Comment thread history', meta: 'Mina · Low priority', note: 'Delivered', due: 'Mar 10' },
    ],
  },
]

export const userMetrics = [
  { label: 'Total Users', value: '18', accent: 'white' },
  { label: 'Active This Week', value: '15', accent: 'teal' },
  { label: 'Managers', value: '3', accent: 'cyan' },
  { label: 'Near Capacity', value: '4', accent: 'rose' },
]

export const users = [
  { name: 'Alicia Nguyen', role: 'Project Manager', focus: 'Planning', workload: '76%', status: 'Available' },
  { name: 'Maya Chen', role: 'Backend Dev', focus: 'API', workload: '92%', status: 'Near max' },
  { name: 'Jordan Lee', role: 'Frontend Dev', focus: 'UI polish', workload: '71%', status: 'Focused' },
  { name: 'Rina Patel', role: 'Product Designer', focus: 'Research', workload: '58%', status: 'Available' },
  { name: 'Sami Noor', role: 'QA Engineer', focus: 'Regression', workload: '41%', status: 'Open' },
]

export const teamRoleMix = [
  { label: 'Developers', value: '8', accent: 'cyan' },
  { label: 'Design & Product', value: '5', accent: 'amber' },
  { label: 'QA', value: '3', accent: 'green' },
  { label: 'Managers', value: '2', accent: 'rose' },
]

export const topLoad = [
  { label: 'Maya Chen', percent: 92, accent: 'rose' },
  { label: 'Jordan Lee', percent: 71, accent: 'amber' },
  { label: 'Alicia Nguyen', percent: 76, accent: 'cyan' },
  { label: 'Rina Patel', percent: 58, accent: 'green' },
]

export const loginHighlights = [
  { number: '01', title: 'Organize work by project and status', description: 'Stay aligned from backlog through done.', accent: 'cyan' },
  { number: '02', title: 'See workload before teams burn out', description: 'Balance assignments with live operational visibility.', accent: 'teal' },
]
