const state = {
  cards:[
    {title:'Total Courses', value:6},
    {title:'Pending Assignments', value:3},
    {title:'Average Marks', value:'82%'},
    {title:'GPA', value:9.6},
  ],
  notifications:[
    'New assignment uploaded for Mathematics',
    'Exam schedule updated: Physics — Nov 30',
    'Project submission deadline extended'
  ],
  activity:[
    'Submitted Math Assignment',
    'Viewed Lecture: Data Structures',
    'Updated profile picture'
  ]
};

const cardsContainer = document.getElementById('cardsContainer');
const notifList = document.getElementById('notifList');
const activityList = document.getElementById('activityList');
const notifBtn = document.getElementById('notifBtn');
const notificationsBox = document.getElementById('notificationsBox');
const menuBtn = document.getElementById('menuBtn');
const sidebar = document.getElementById('sidebar');
const themeToggle = document.getElementById('themeToggle');

function renderCards(){
  cardsContainer.innerHTML = '';
  state.cards.forEach(c=>{
    const el = document.createElement('div');
    el.className = 'card';
    el.innerHTML = `<h4>${c.title}</h4><p>${c.value}</p>`;
    cardsContainer.appendChild(el);
  });
}

function renderNotifications(){
  notifList.innerHTML = '';
  state.notifications.forEach(n=>{
    const li = document.createElement('li');
    li.textContent = n;
    notifList.appendChild(li);
  });
}

function renderActivity(){
  activityList.innerHTML = '';
  state.activity.forEach(a=>{
    const li = document.createElement('li');
    li.textContent = a;
    activityList.appendChild(li);
  });
}

notifBtn.addEventListener('click', ()=> {
  notificationsBox.classList.toggle('visible');
  if(notificationsBox.classList.contains('visible')){
    notificationsBox.style.display = 'block';
  } else {
    notificationsBox.style.display = '';
  }
});

menuBtn.addEventListener('click', ()=> {
  sidebar.classList.toggle('open');
});

function setTheme(t){
  if(t === 'dark') document.documentElement.setAttribute('data-theme','dark');
  else document.documentElement.removeAttribute('data-theme');
  localStorage.setItem('theme', t);
}

themeToggle.addEventListener('click', ()=>{
  const current = localStorage.getItem('theme') === 'dark' ? 'light' : 'dark';
  setTheme(current === 'dark' ? 'dark' : 'light');
});
(function init(){
  renderCards();
  renderNotifications();
  renderActivity();
  const saved = localStorage.getItem('theme') || 'light';
  if(saved === 'dark') setTheme('dark');
})();
