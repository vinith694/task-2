let users = [
    {name: "Vinith D", email: "vinithd5727@gmail.com"},
    {name: "Joyal V", email: "joyal1008@gmail.com"},
    {name: "Gowtham R", email: "gowthamraam@gmail.com"},
    {name: "Vijay B", email: "vijayb2006@gmail.com"},
    {name: "Viknesh  V", email:"vikneshmoorthi@gmail.com"}
];
function showUsers(data) {
    let output = "";
    data.forEach(function(user) {
        output += `
            <div class="card">
                <h3>${user.name}</h3>
                <p>${user.email}</p>
            </div>
        `;
    });
    document.getElementById("users").innerHTML = output;
}
function searchUser() {
    let value = document.getElementById("search").value.toLowerCase();
    let filtered = users.filter(function(u) {
        return u.name.toLowerCase().includes(value);
    });
    showUsers(filtered);
}
showUsers(users);