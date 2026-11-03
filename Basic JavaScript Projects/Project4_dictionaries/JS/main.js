function my_Dictionary() {
// Create a dictionary with key-value pairs
var Animal = {
Species: "Dog",
Color: "Brown",
Breed: "Labrador",
Age: 5,
Sound: "Bark"
};
// Delete the Sound key from the dictionary
delete Animal.Sound;

// Display dictionary values in HTML
document.getElementById("Dictionary").innerHTML =
"Species: " + Animal.Species + ", Color: " + Animal.Color +
"<br>Sound after deletion: " + Animal.Sound;

}
