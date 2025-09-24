let menu=document.querySelector('#menu-btn');
let navbar =document.querySelector('.header .nav');
let header =document.querySelector('.header');
menu.onclic=()=>{
    menu.classList.toggle('fa-times');
    navbar.classList.toggle('active');
}


window.onscroll=()=>{
    menu.classList.remove('fa-times');
    navbar.classList.remove('active');
    if (window.scrollY > 0){
        header.classList.add('active');
    }else{
        header.classList.remove('active');
    }
    

}

/*booking */

//data
let currentPatients = [];
let upcomingPatients = [];
let waitingPatients = [];

//new booking
document.getElementById('bookingForm').addEventListener('submit', function(event) {
    event.preventDefault();
    
    const patientName = document.getElementById('patientName').value;
    const patientStatus = document.getElementById('patientStatus').value;

    if (patientStatus === 'current') {
        currentPatients.push(patientName);
        updatePatientList('current');
    } else if (patientStatus === 'upcoming') {
        upcomingPatients.push(patientName);
        updatePatientList('upcoming');
    } else if (patientStatus === 'waiting') {
        waitingPatients.push(patientName);
        updatePatientList('waiting');
    }

    $('#newBookingModal').modal('hide');
    document.getElementById('bookingForm').reset();
});

//fun to update data
function updatePatientList(status) {
    let list = [];
    
    if (status === 'current') {
        list = currentPatients;
        renderList('#currentPatients', list);
    } else if (status === 'upcoming') {
        list = upcomingPatients;
        renderList('#upcomingPatients', list);
    } else if (status === 'waiting') {
        list = waitingPatients;
        renderList('#waitingPatients', list);
    }
}

// drop
function renderList(selector, list) {
    const ul = document.querySelector(selector);
    ul.innerHTML = '';
    list.forEach((patient, index) => {
        const li = document.createElement('li');
        li.className = 'list-group-item d-flex justify-content-between align-items-center';
        li.textContent = patient;
        
        const button = document.createElement('button');
        button.className = 'btn btn-danger btn-sm';
        button.textContent = 'cancel';
        button.onclick = () => {
            removePatient(selector, index);
        };
        
        li.appendChild(button);
        ul.appendChild(li);
    });
}

// cancle
function removePatient(selector, index) {
    if (selector === '#currentPatients') {
        currentPatients.splice(index, 1);
        updatePatientList('current');
    } else if (selector === '#upcomingPatients') {
        upcomingPatients.splice(index, 1);
        updatePatientList('upcoming');
    } else if (selector === '#waitingPatients') {
        waitingPatients.splice(index, 1);
        updatePatientList('waiting');
    }
}

