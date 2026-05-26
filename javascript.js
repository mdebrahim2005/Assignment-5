
// login button functionality
const username = document.getElementById("username");
const password = document.getElementById("password");
const signInButton = document.querySelector(".btn-primary");

signInButton.addEventListener("click", function() {
     
    if (username.value === "admin" && password.value === "admin123") {
        alert("Login successful!");
        window.location.href = 'home.html';

    } else {
        alert("Invalid username or password. Please try again.");
    }

});



// btn click functionality
const activeremove=()=>{
    const btnremove = document.querySelectorAll(".btn");
    btnremove.forEach(btn=> { 
            btn.classList.remove("active");
} );}

const btns = document.querySelectorAll(".btn");
btns.forEach(btn => {
    btn.addEventListener("click", function() {
        activeremove();
        this.classList.add("active");
    });
});



const issueContainer = document.getElementById("all-issue-container");
issueContainer.innerHTML = "";

const issueload = () => {
    const url =`https://phi-lab-server.vercel.app/api/v1/lab/issues`
    fetch(url)
    .then(response => response.json())
    .then(data => displayIssues(data))


};
        


    const displayIssues = (data) => {
       
     data.data.forEach(issue => {
        
      
          
         const priorityColor = issue.priority === "high"? "bg-red-200 text-red-700": issue.priority === "medium"? "bg-yellow-200 text-yellow-700": "bg-gray-200 text-gray-700";
         
           const issueElement = document.createElement("div");
        issueElement.innerHTML = `
        

         <div class=" w-[310px] h-[320px] bg-base-300 rounded-lg p-4 shadow-md md:w-[290px] md:mx">

        
        <div class="flex items-center  justify-between">
            <img src="/assets/Open-Status.png" alt="">
            <h2 class="badge  ${priorityColor} py-3"> ${issue.priority}

            
            </h2>
        </div>
        <div class="mt-4 mb-4"> 
            <h1 class="text-lg font-semibold">${issue.title}</h1>
            <p class="text-sm text-gray-600">${issue.description}</p>

        </div>
        <div>
            <p class="badge rounded-lg bg-red-200"> ${issue.labels}</p>
            <p class="badge rounded-lg bg-[#FDE68A]">${issue.labels}</p>

        </div>
        

        <div>
            <p class=" py-3">#1by john_doe</p>
            <p class="">1/15/2024</p>

        </div>



`;
        issueContainer.appendChild(issueElement);
     });
  
    }

issueload();
