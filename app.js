console.log("heyyy")

let userArr = [
    {
        Name: "Ali",
        city: "Captown",
        country: "AFRICA",
        description: " !!Hey i am a full stack developer it is my passion ",
        profilepic: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTi2haw1278i40sszGwCvy7LKP3j2KqLTnPJg&s"
    },

    {
        Name: "Mustafa",
        country: "UK",
        city: "GreenCity",
        description: " Hey!! i am a backend developer  my passion is create 3D Websites and Apps",
        profilepic: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTi2haw1278i40sszGwCvy7LKP3j2KqLTnPJg&s"
    },

    {
        Name: "Taqweem",
        country: "GERMANY",
        city: "etc",
        description: " Hey!! i am a UI & UX desginer my passion is desiged 3D Websites and Apps",
        profilepic: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTi2haw1278i40sszGwCvy7LKP3j2KqLTnPJg&s"
    },

    {
        Name: "Saim",
        country: "NEWZELAND",
        city: "etc",
        description: " Hey!! i am a UI & UX desginer my passion is desiged 3D Websites and Apps",
        profilepic: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTi2haw1278i40sszGwCvy7LKP3j2KqLTnPJg&s"
    },
    {
        Name: "Salman",
        country: "NEWROK",
        city: "etc",
        description: " Hey!! i am a UI & UX desginer my passion is desiged 3D Websites and Apps",
        profilepic: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTi2haw1278i40sszGwCvy7LKP3j2KqLTnPJg&s"
    }
]




console.log(userArr)

let count = 0;
let container = document.getElementById("container")

function nextHandler() {
    count++
    let currentUser = userArr[count]

    if (userArr.length == count + 1) {
        count = -1
    }
    container.innerHTML = ` <div class="container" id="container">
        <div class="img-Area">
            <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTi2haw1278i40sszGwCvy7LKP3j2KqLTnPJg&s alt="">
        </div>
        <div class="info">
            <h2>${currentUser.Name}</h2>
        <h4>${currentUser.city}, ${currentUser.country}</h4>
            <p>${currentUser.description}</p>
        </div>
        <div class="btn">
            <button onclick="nextHandler()">Next</button>
            <button onclick="backHandler()">Back</button>
        </div>
    </div>  `
}

function backHandler() {
    count--
    
    if (count == -1) {
        count = userArr.length - 1
    }
    container.innerHTML = ` <div class="container" id="container">
    <div class="img-Area">
    <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTi2haw1278i40sszGwCvy7LKP3j2KqLTnPJg&s alt="">
    </div>
        <div class="info">
            <h2>${currentUser.Name}</h2>
        <h4>${currentUser.city}, ${currentUser.country}</h4>
        <p>${currentUser.description}</p>
        </div>
        <div class="btn">
        <button onclick="nextHandler()">Next</button>
            <button onclick="backHandler()">Back</button>
            </div>
            </div>  `
        }
        let currentUser = userArr[count]