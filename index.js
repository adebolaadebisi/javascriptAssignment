function displayInfo() {
    //student should modify these varibles
    const firstName = "Adebola";
    const lastName = "Adebisi";
    const age = 20;
    const isStudent = true;
    const favoriteColor = "purple";

    //calculate future age
    const futureAge = age + 5;

    //Create formatted display
    const personalInfo = `
        <div style="border: 2px solid ${favoriteColor}; padding: 15px; border-radius: 8px; background-color: #f9f9f9;">
            <h4 style="color: ${favoriteColor}; margin-top: 0;">Personal Information Card</h4>
            <p><span class ="highlight">Name:</span> ${firstName} ${lastName}</p>
            <p><span class ="highlight">Current Age:</span> ${age} years old</p>
            <p><span class ="highlight">Student Status:</span> ${isStudent ? 'Yes, I am a student' : 'No, I am not a student'}</p>
            <p><span class ="highlight">Favorite Color:</span> ${favoriteColor}</p>
            <p><span class ="highlight">In 5 years:</span> I will be ${futureAge} years old
    
    </div>
    `;
    document.getElementById('personalinfo-output').innerHTML = personalInfo;
}
function createCustomInfo() {
    // Get user input
    const firstName =  "Adebisi";
    const lastName = "Adebola";
    const age =  20;
    const isStudent =  true;
const favoriteColor =  "purple";
    const futureAge = age + 5;
    const personalInfo = `
        <div style="border: 2px solid ${favoriteColor}; padding: 15px; border-radius: 8px; background-color: #f9f9f9;">
            <h4 style="color: ${favoriteColor}; margin-top: 0;">Your Personal Information Card</h4>
            <p><strong></strong>my name is ${firstName} ${lastName}</p>
            <p><strong> my Current Age is</strong> ${age} years old</p>
            <p><strong></strong> ${isStudent ? 'Yes, I am a student' : 'No, I am not a student'}</p>
            <p><strong> my Favorite Color is </strong> ${favoriteColor}</p>
            <p><strong>In 5 years</strong> i  will be ${futureAge} years old</p>
    `;
    document.getElementById('personalinfo-output').innerHTML = personalInfo;
}
    
    
    
 
