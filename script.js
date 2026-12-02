function getUser(){
fetch("https://randomuser.me/api/?results=5")
.then(rawData => rawData.json())
.then((data) => {
document.querySelector('.cardContainer').innerHTML =  ""
data.results.forEach((user) => {
  
let card = document.createElement('div');
card.className = "users bg-gray-800 w-full p-5 rounded-xl shadow-lg flex items-center gap-4 border border-gray-700 hover:bg-gray-700 transition-all duration-300";

let profileImg = document.createElement('img');
profileImg.src = user.picture.large;
profileImg.alt = user.name.first;
profileImg.className = "w-14 h-14 rounded-full object-cover shrink-0";

let userDetails = document.createElement('div');
userDetails.className = "flex flex-col gap-1 min-w-0";

let userName = document.createElement('h2');
userName.textContent = `${user.name.first} ${user.name.last}`;
userName.className = "text-lg font-bold text-white";

let userEmail = document.createElement('p');
userEmail.textContent = user.email;
userEmail.className = "text-sm text-gray-400 break-all";

let userStatus = document.createElement('span');
userStatus.textContent = "Active";
userStatus.className = "bg-blue-900/50 text-blue-400 text-xs font-medium px-3 py-1 rounded-full w-fit mt-1";

userDetails.append(userName, userEmail, userStatus);

card.append(profileImg, userDetails)

document.querySelector('.cardContainer').appendChild(card)

});

})
}
getUser()
document.querySelector('#refreshBtn').addEventListener('click', function(){
    getUser()
})