// Create an object named person
let person = {
    name:"Emily",                            //Name property
    age: 20,                               //Age property
    city:"Lagos",                         //City property
    email: "emilyeniola7@gmail.com",      //Additional property-email
    phone: "08138330936",                  //Additional property-phone
    interest: ["reading", "movies", "music", "coding"],   //Addiional property-arrays of interests

//Method to introduce the person
introduce: function () {
       return `Hello, my name is ${this.name}. I am ${this.age} years old and I live in ${this.city}.`;
},
}
       //Log person object to the console 
       console.log(person);     

       //Call the introduce method and log result
       console.log(person.introduce());

//Method to update email, phone, and interests
 updateDetails: function  (email, phone, interests) {
      this.email = email;
      this.phone = phone;
      this.interests = interests;
}
// Display details method
displayDetails: function () {
    return `
    <strong>Name:</strong> ${this.name}<br>
    <strong>Age:</strong> ${this.age}<br>
    <strong>City:</strong> ${this.city}<br>
    <strong>Email:</strong> ${this.email}<br>
    <strong>Phone:</strong> ${this.phone}<br>
    <strong>Interests:</strong> ${this.interests.join(", ")}<br>

    `;    
}
;
// Update info when button is clicked on
document.getElementById("updateBtn").addEventListener("click", function () {
    let email = document.getElementById("email").Value;
    let phone = document.getElementById("phone").Value;
    let interests = document.getElementById("interests") .value.split(",");
});
 //Update person object
    person.updateDetails(email, phone, interests);
    document.getElementById("personDetails").innerHTML = person.displayDetails();

// Handle form submission
document.getElementById("personForm").addEventListener("submit", function (event) {
    event.preventDefault(); // Prevent page reload

//Update person object
person.updateProperties(email, phone, interests);
// Display updated details
document.getElementById("personDetails").innerHTML = person.displayDetails();
});
//Show default info on page load
document.getElementById("personDetails").innerHTML = person.displayDetails();
