let div = document.querySelector("#container")

const students = [
      { name: "Aisha", marks: 87 },
      { name: "Bilal", marks: 72 },
      { name: "Carlos", marks: 95 },
      { name: "Divya", marks: 66 }
    ];

for (let i =0; i<students.length; i++){
  div.innerHTML += `
        <div class="children">
            <h1>Name: ${students[i].name}</h1>
            <h4>Marks: ${students[i].marks}</h4>
        </div>
  
  `  
}

////////////////

let topStudent = students[0];


for (let i = 1; i < students.length; i++) {
    if (students[i].score > topStudent.score) {
        topStudent = students[i];
    }
}

document.querySelector("#result").innerHTML = `
    <h2>Top Scorer</h2>
    <p>Name: ${topStudent.name}</p>
    <p>Marks: ${topStudent.marks}</p>
`;

///////////////////////


const form = document.querySelector("#userForm"); 

function submit() {
const user = {
        name: document.querySelector("#name").value,
        email: document.querySelector("#email").value,
        age: document.querySelector("#age").value
    };

    document.querySelector("#result").innerHTML =
        `<p>Name: ${user.name}</p>
         <p>Email: ${user.email}</p>
         <p>Age: ${user.age}</p>`;
;

}

