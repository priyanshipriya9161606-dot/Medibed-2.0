async function loadPortalCenters(){

    const container =
    document.getElementById(
    "centerContainer"
    );

    if(!container){

        return;

    }

    try{

        const response =
        await fetch(
        "http://localhost:5000/centers"
        );

        const centers =
        await response.json();

        container.innerHTML = "";

        centers.forEach(center => {

            container.innerHTML += `

            <div class="center-card">

                <h3>
                    ${center.name}
                </h3>

                <p>
                    Available Beds:
                    ${center.beds}
                </p>

                <p>
                    ICU Beds:
                    ${center.icu}
                </p>

                <p>
                    City:
                    ${center.city}
                </p>

                <p>

${center.name.includes("AIIMS")

? "🏥 Government Hospital"

: "🏨 Private Hospital"}

</p>

<p>

📍 Location :
${center.city}

</p>

<p>

🏢 Departments

<br>

❤️ Cardiology

<br>

🫁 Pulmonology

<br>

🦴 Orthopedics

</p>

<p class="status">

${center.beds > 100

? "🟢 Available"

: center.beds > 50

? "🟡 Limited"

: "🔴 Critical"}

</p>

<a
href="https://www.google.com/maps/search/?api=1&query=${center.name}+${center.city}"
target="_blank"
class="map-btn">

📍 View Location

</a>

<br><br>

<button
class="contact-btn">

📞 Contact Hospital

</button>






                 <p>

📞 Contact :
1800-108-108

</p>



            </div>

            `;

        });

    }

    catch(error){

        console.log(error);

    }

}

loadPortalCenters();

async function loadPortalStats(){

    try{

        const response =
        await fetch(
        "http://localhost:5000/centers"
        );

        const centers =
        await response.json();

        let totalBeds = 0;

        let totalICU = 0;

        centers.forEach(center => {

            totalBeds +=
            Number(center.beds);

            totalICU +=
            Number(center.icu);

        });

        document.getElementById(
        "portalHospitalCount"
        ).innerText =
        centers.length;

        document.getElementById(
        "portalBedCount"
        ).innerText =
        totalBeds;

        document.getElementById(
        "portalICUCount"
        ).innerText =
        totalICU;

    }

    catch(error){

        console.log(error);

    }

}

loadPortalStats();

if(document.getElementById("lastUpdated")){

document.getElementById(
"lastUpdated"
).innerText =

"Last Updated : " +

new Date().toLocaleString();

}


function registerUser() {

    const name =
    document.getElementById("fullName").value;

    const email =
    document.getElementById("email").value;

    const password =
    document.getElementById("password").value;

    if(name === "" ||
       email === "" ||
       password === ""){

        alert("Sab fields fill karo");

        return;
    }

    localStorage.setItem(
"patientName",
name
);

    localStorage.setItem("userEmail", email);

    localStorage.setItem("userPassword", password);

    alert("Account Created Successfully");


    window.location.href =
"signin.html";


}

function loginUser(){

    const email =
    document.getElementById(
    "loginEmail"
    ).value;

    const password =
    document.getElementById(
    "loginPassword"
    ).value;

    // ADMIN LOGIN

    if(

    email === "admin@medibed.com"

    &&

    password === "admin123"

    ){

        localStorage.setItem(
        "userName",
        "Administrator"
        );

        alert(
        "✅ Admin Login Successful"
        );

        window.location.href =
        "dashboard.html";

        return;

    }

    // PATIENT LOGIN

    const savedEmail =
    localStorage.getItem(
    "userEmail"
    );

    const savedPassword =
    localStorage.getItem(
    "userPassword"
    );

    if(

    email === savedEmail

    &&

    password === savedPassword

    ){

        alert(
        "✅ Login Successful"
        );

        window.location.href =
"patient-dashboard.html";
    }

    else{

        alert(
        "❌ Wrong Email Or Password"
        );

    }

}



















    

if(document.getElementById("welcomeText")){

    const userName =
    localStorage.getItem("userName");

    document.getElementById(
    "welcomeText"
    ).innerText =
    "Welcome " + userName + " 👋";

}
function logoutUser(){

localStorage.clear();

alert(
"Logged Out Successfully"
);

window.location.href =
"signin.html";

}
async function addCenter() {

    const name =
    document.getElementById(
    "centerName"
    ).value;

    const city =
    document.getElementById(
    "centerCity"
    ).value;

    const beds =
    document.getElementById(
    "centerBeds"
    ).value;

    const icu =
    document.getElementById(
    "centerICU"
    ).value;

    if(
        name === "" ||
        city === "" ||
        beds === "" ||
        icu === ""
    ){

        alert(
        "Sab Fields Fill Karo"
        );

        return;

    }

    const newCenter = {

        name,
        city,
        beds,
        icu

    };

    try{

        await fetch(

            "http://localhost:5000/add-center",

            {

                method : "POST",

                headers : {

                    "Content-Type":
                    "application/json"

                },

                body :
                JSON.stringify(
                newCenter
                )

            }

        );

        alert(
        "Center Added Successfully"
        );

        loadCenters();

    }

    catch(error){

        console.log(error);

        alert(
        "Error Adding Center"
        );

    }

}
function showCenters(){

const centerList =

document.getElementById(
"centerList"
);

if(!centerList){

return;

}

let totalBeds = 0;

let totalICU = 0;

centerList.innerHTML = "";

const centers =

JSON.parse(

localStorage.getItem(
"careCenters"
)

)

|| [];

centers.forEach(center=>{

centerList.innerHTML += `

<div class="dynamic-card">

<h3>${center.name}</h3>

<p>City : ${center.city}</p>

<p>Beds : ${center.beds}</p>

<p>ICU : ${center.icu}</p>













<button
onclick="editCenter('${center.name}')">

Edit

</button>

<button
onclick="deleteCenter('${center.name}')">

Delete

</button>

</div>

`;

});

}
async function loadCenters() {

    try {

        const response =
        await fetch(
        "http://localhost:5000/centers"
        );

        const centers =
        await response.json();

        const centerList =
        document.getElementById(
        "centerList"
        );

let totalBeds = 0;

let totalICU = 0;

        centerList.innerHTML = "";



        centers.forEach(center => {

          totalBeds += Number(
center.beds
);

totalICU += Number(
center.icu
);  


            centerList.innerHTML += `

            <div class="dynamic-card">

<h3>${center.name}</h3>

<p>
Available Beds : ${center.beds}
</p>

<p>
ICU Beds : ${center.icu}
</p>

<p>
City : ${center.city}
</p>

<p>

${center.name.includes("AIIMS")

? "🏥 Government Hospital"

: "🏨 Private Hospital"}

</p>

<p>
📍 Location : ${center.city}
</p>

<p>
🏢 Departments
<br>
❤️ Cardiology
<br>
🫁 Pulmonology
<br>
🦴 Orthopedics
</p>



<a
href="https://www.google.com/maps/search/?api=1&query=${center.name}+${center.city}"
target="_blank"
class="map-btn">

📍 View Location

</a>

<br><br>

<button
class="contact-btn"
onclick="alert('Hospital Contact : 1800-108-108')">

📞 Contact Hospital

</button>

<p>
📞 Contact : 1800-108-108
</p>
















          
              <p class="status">

${center.beds > 100

? "🟢 Available"

: center.beds > 50

? "🟡 Limited"

: "🔴 Critical"}

</p>



                <button
                onclick="editCenter(${center.id})">

                Edit

                </button>

                <button
                onclick="deleteCenter(${center.id})">

                Delete

                </button>

            </div>

            `;

        });

        document.getElementById(
"hospitalCount"
).innerText =
centers.length;

document.getElementById(
"bedCount"
).innerText =
totalBeds;

document.getElementById(
"icuCount"
).innerText =
totalICU;

















































if(document.getElementById("lastUpdated")){

document.getElementById(
"lastUpdated"
).innerText =

"Last Updated : " +

new Date().toLocaleString();

}












    }

    catch(error){

        console.log(error);

    }

}

loadCenters();

function searchCenter(){

const searchValue =
document.getElementById(
"searchBox"
).value.toLowerCase();

const cards =
document.querySelectorAll(
".center-card, .dynamic-card"
);

let found = false;

let suggestions = [];

cards.forEach(card=>{

const text =
card.innerText.toLowerCase();

const hospitalName =
card.querySelector("h3").innerText;

if(text.includes(searchValue)){

card.style.display = "block";

found = true;

suggestions.push(
hospitalName
);

}
else{

card.style.display = "none";

}

});

const msg =
document.getElementById(
"notFoundMessage"
);

if(msg){

if(!found && searchValue !== ""){

msg.innerText =
"❌ Hospital Not Found";

}
else{

msg.innerText = "";

}

}

const suggestionBox =
document.getElementById(
"searchSuggestion"
);

if(suggestionBox){

suggestionBox.innerHTML =

suggestions.length > 0

?

"<b>Suggestions:</b><br>" +

suggestions.join("<br>")

:

"";

}

}



async function deleteCenter(id){

    try{

        await fetch(

            `http://localhost:5000/delete-center/${id}`,

            {

                method : "DELETE"

            }

        );

        alert(
        "Hospital Deleted"
        );

        loadCenters();

    }

    catch(error){

        console.log(error);

    }

}

function filterCity(){

const city =
document.getElementById(
"cityFilter"
).value.toLowerCase();

const cards =
document.querySelectorAll(
".center-card, .dynamic-card"
);

cards.forEach(card=>{

if(
card.innerText
.toLowerCase()
.includes(city)
){

card.style.display =
"block";

}
else{

card.style.display =
"none";

}

});

}


async function editCenter(id){

    const newBeds =
    prompt(
    "Enter New Bed Count"
    );

    const newICU =
    prompt(
    "Enter New ICU Count"
    );

    if(
        !newBeds ||
        !newICU
    ){

        return;

    }

    try{

        await fetch(

            `http://localhost:5000/update-center/${id}`,

            {

                method : "PUT",

                headers : {

                    "Content-Type":
                    "application/json"

                },

                body : JSON.stringify({

                    beds : newBeds,

                    icu : newICU

                })

            }

        );

        alert(
        "Hospital Updated"
        );

        loadCenters();

    }

    catch(error){

        console.log(error);

    }

}












function requestBed(){

alert(
"✅ Bed Request Submitted Successfully"
);

}

function requestICU(){

alert(
"✅ ICU Request Submitted Successfully"
);

}















function submitBedRequest(){

const name =
document.getElementById(
"patientName"
).value;

const phone =
document.getElementById(
"patientPhone"
).value;

const hospital =
document.getElementById(
"hospitalName"
).value;

const resource =

document.getElementById(
"resourceType"
).value;

const requiredDate =
document.getElementById(
"requiredDate"
).value;

const message =
document.getElementById(
"message"
).value;


if(
name === "" ||
phone === "" ||
hospital === "" ||
resource === ""
){

alert(
"Please fill all fields"
);

return;

}

const requestId =

"REQ" +

Date.now();


const requestData = {

requestId,   
name,
phone,
hospital,
resource,
requiredDate,
message,
status : "Pending 🟡"

};

let requests =

JSON.parse(
localStorage.getItem(
"requests"
)
)

|| [];

requests.push(
requestData
);

localStorage.setItem(
"requests",
JSON.stringify(
requests
)
);

alert(
"✅ Resource Request Submitted Successfully"
);

loadRequests();
}

















function adminLogin(){

const email =

document.getElementById(
"adminEmail"
).value;

const password =

document.getElementById(
"adminPassword"
).value;

if(

email === "admin@medibed.com"

&&

password === "admin123"

){

    localStorage.setItem(
"userName",
"Administrator"
);

alert(
"✅ Admin Login Successful"
);




window.location.href =
"dashboard.html";

}

else{

alert(
"❌ Invalid Admin Credentials"
);

}

}

if(
document.getElementById(
"patientWelcome"
)
){

const patientName =

localStorage.getItem(
"patientName"
);

document.getElementById(
"patientWelcome"
).innerText =

"Welcome " +

patientName +

" 👋";

}








function loadRequests(){

const container =

document.getElementById(
"requestHistory"
);

if(!container){

return;

}

const requests =

JSON.parse(
localStorage.getItem(
"requests"
)
)

|| [];

if(requests.length === 0){

container.innerHTML =

"No Requests Yet";

return;

}

container.innerHTML = "";

requests.forEach(request => {

container.innerHTML += `

<div class="dynamic-card">

<h3>
${request.resource}
</h3>

<p>

Tracking ID :

${request.requestId}

</p>

<p>

Patient :
${request.name}

</p>

<p>

Hospital :
${request.hospital}

</p>

<p>

Required Date :
${request.requiredDate || "Not Selected"}

</p>

<p>

Message :
${request.message || "No Message"}

</p>



<p>

Phone :
${request.phone}

</p>

<p>

Status :
${request.status || "Pending 🟡"}

</p>

<p>

Admin Reply :

${request.reply || "No Reply Yet"}

</p>

</div>

`;

});


if(
document.getElementById(
"requestCount"
)
){

document.getElementById(
"requestCount"
).innerText =

requests.length;

}












}



loadRequests();



loadAdminRequests();

















function loadAdminRequests(){

const container =
document.getElementById(
"adminRequests"
);

if(!container){

return;

}

const requests =

JSON.parse(
localStorage.getItem(
"requests"
)
)

|| [];

const pending =

requests.filter(
r => r.status === "Pending 🟡"
).length;

const accepted =

requests.filter(
r => r.status === "Accepted ✅"
).length;

const rejected =

requests.filter(
r => r.status === "Rejected ❌"
).length;

if(document.getElementById("pendingCount")){

document.getElementById(
"pendingCount"
).innerText = pending;

}

if(document.getElementById("acceptedCount")){

document.getElementById(
"acceptedCount"
).innerText = accepted;

}

if(document.getElementById("rejectedCount")){

document.getElementById(
"rejectedCount"
).innerText = rejected;

}



if(requests.length === 0){

container.innerHTML =
"No Requests Yet";

return;

}

container.innerHTML = "";

requests.forEach((request,index)=>{

container.innerHTML += `

<div class="dynamic-card">

<h3>
${request.resource}
</h3>

<p>

Tracking ID :

${request.requestId}

</p>

<p>
Patient :
${request.name}
</p>

<p>
Hospital :
${request.hospital}
</p>

<p>

Required Date :
${request.requiredDate || "Not Selected"}

</p>

<p>

Message :
${request.message || "No Message"}

</p>












<p>
Status :
${request.status}
</p>

<input
type="text"
id="adminReply${index}"
placeholder="Reply to patient">

<button
onclick="sendReply(${index})">

💬 Send Reply

</button>


<button
onclick="approveRequest(${index})">

✅ Approve

</button>

<button
onclick="rejectRequest(${index})">

❌ Reject

</button>

</div>

`;

});

}

loadAdminRequests();


function approveRequest(index){

let requests =

JSON.parse(
localStorage.getItem(
"requests"
)
)

|| [];

requests[index].status =
"Accepted ✅";

localStorage.setItem(
"requests",
JSON.stringify(requests)
);

loadAdminRequests();

loadRequests();

}






















function rejectRequest(index){

let requests =

JSON.parse(
localStorage.getItem(
"requests"
)
)

|| [];

requests[index].status =
"Rejected ❌";

localStorage.setItem(
"requests",
JSON.stringify(requests)
);

loadAdminRequests();

loadRequests();

}














function sendReply(index){

let requests =

JSON.parse(
localStorage.getItem(
"requests"
)
)

|| [];

const reply =

document.getElementById(
`adminReply${index}`
).value;

requests[index].reply =
reply;

localStorage.setItem(
"requests",
JSON.stringify(requests)
);

loadAdminRequests();

}