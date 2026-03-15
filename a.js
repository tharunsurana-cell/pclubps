
const groundroomstotal = 5;
const firstroomstotal = 5;

const searchbtn = document.getElementById('searchbtn');
const floorplan = document.getElementById('floorplan');
const dateinput = document.getElementById('bookingdate');

const today= new Date().toISOString().split('T')[0];
dateinput.min = today; 
dateinput.value = today;

searchbtn.addEventListener('click', () => {
    const namevalue = document.getElementById('studentname').value;
    const datevalue = dateinput.value;
    
    if (!namevalue || !datevalue) {
        alert("Please enter a name and select a date.");
        return;
    }
    
    floorplan.style.display = 'flex';
    roomcheck();
});

function roomcheck() {
    cleanpastbookings();
    const grounddiv = document.getElementById('groundfloorrooms');
    const firstdiv = document.getElementById('firstfloorrooms');
    
    grounddiv.innerHTML = '<h2>Ground Floor</h2>';
    firstdiv.innerHTML = '<h2>First Floor</h2>';

    const currentbookings = JSON.parse(localStorage.getItem(getstoragekey())) || {};

    for (let i = 1; i <= groundroomstotal; i++) {
        grounddiv.appendChild(createroom(`g${i}`, 3, currentbookings));
    }
    for (let i = 1; i <= firstroomstotal; i++) {
        firstdiv.appendChild(createroom(`f${i}`, 4, currentbookings));
    }

    updatenoticeboard(currentbookings);
    updateregister();
}

function createroom(roomname, tablelimit, currentbookings) {
    const roomcontainer = document.createElement('div');

    roomcontainer.className = 'roombox';
    roomcontainer.innerHTML = `<strong>Room ${roomname}</strong>`;
    
    const gridcontainer = document.createElement('div');
    gridcontainer.className = 'tablesgrid';

    for (let t = 1; t <= tablelimit; t++) {
        const tableid = `${roomname}t${t}`;
        const tablediv = document.createElement('div');
        tablediv.className = 'tableunit';
        
        if (currentbookings[tableid]) {
            tablediv.classList.add('booked');
            tablediv.setAttribute('datastudent', currentbookings[tableid]);
            tablediv.onclick = () => removebooking(tableid);
        } else {
            tablediv.onclick = () => savebooking(tableid);
            tablediv.title = "Available";
        }
        gridcontainer.appendChild(tablediv);
    }
    roomcontainer.appendChild(gridcontainer);
    return roomcontainer;
}

function getstoragekey() {
    const d = dateinput.value;
    const t = document.getElementById('timeslot').value;
    return `bookings${d}${t}`;
}

function savebooking(id) {
    const sname = document.getElementById('studentname').value;
    const storagekey = getstoragekey();
    let data = JSON.parse(localStorage.getItem(storagekey)) || {};

    if (confirm(`Confirm booking fo ${id} from ${sname}?`)) {
        data[id] = sname;
        localStorage.setItem(storagekey, JSON.stringify(data));
        roomcheck();
    }
}

function removebooking(id) {
    const storagekey = getstoragekey();
    let data = JSON.parse(localStorage.getItem(storagekey)) || {};

    if (confirm(`Cancel the booking of ${id}?`)) {
        delete data[id];
        localStorage.setItem(storagekey, JSON.stringify(data));
        roomcheck();
    }
}

function updatenoticeboard(bookings) {
    const total = (groundroomstotal * 3) + (firstroomstotal * 4);
    const occupied = Object.keys(bookings).length;
    const remaining = total - occupied;
    
    const board = document.getElementById('summaryboard');
    board.innerHTML = `
        <div class="noticeboard">
            <strong>NOTICE BOARD</strong>
            <p>Occupied: <span style="color:red">${occupied}</span></p>
            <p>Available: <span style="color:green">${remaining}</span></p>
        </div>
    `;
}

function updateregister() {
    const reg = document.getElementById('bookingregister');
    let html = `<h3>MASTER BOOKING REGISTER</h3>
                <table>
                    <tr>
                        <th>Student Name</th>
                        <th>Date</th>
                        <th>Time Slot</th>
                        <th>Table ID</th>
                    </tr>`;
    let found = false;

    for (let i = 0; i < localStorage.length; i++) {
        const key = localStorage.key(i);
        if (key && key.startsWith('bookings')) {
            found = true;
            
          
            const datematch = key.match(/\d{4}-\d{2}-\d{2}/);
            const displaydate = datematch ? datematch[0] : "Unknown";
            const displaytime = key.split(displaydate)[1] || "All Day";
            
            const data = JSON.parse(localStorage.getItem(key));
            
            Object.keys(data).forEach(id => {
                html += `<tr>
                            <td>${data[id]}</td>
                            <td>${displaydate}</td>
                            <td>${displaytime.replace(/_/g, '')}</td>
                            <td>${id}</td>
                         </tr>`;
            });
        }
    }
    reg.innerHTML = found ? html + `</table>` : `<h3>REGISTER EMPTY</h3>`;
}

function cleanpastbookings() {
    const todaydate = new Date().toISOString().split('T')[0];

    for (let i = 0; i < localStorage.length; i++) {
        const key = localStorage.key(i);
        if (key && key.startsWith('bookings')) {
            const match = key.match(/\d{4}-\d{2}-\d{2}/);
            
            if (match) {
                const saveddate = match[0];
                if (saveddate < todaydate) {
                    localStorage.setItem('lastcleaned', saveddate); 
                    localStorage.removeItem(key);
                    cleanpastbookings(); 
                    return;
                }
            }
        }
    }
}


cleanpastbookings();