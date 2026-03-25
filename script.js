function generatePlan() {
    let subject = document.getElementById("subject").value;
    let time = document.getElementById("time").value;
    let mood = document.getElementById("mood").value;

    let studyTime, breakTime, message;

    if (mood === "energetic") {
        studyTime = 50;
        breakTime = 10;
        message = "🔥 You're on fire! Push your limits!";
    } 
    else if (mood === "normal") {
        studyTime = 40;
        breakTime = 10;
        message = "👍 Stay consistent!";
    } 
    else if (mood === "tired") {
        studyTime = 25;
        breakTime = 15;
        message = "😴 Take it easy, but stay focused.";
    } 
    else if (mood === "stressed") {
        studyTime = 20;
        breakTime = 20;
        message = "🧘 Relax. Small steps matter.";
    } 
    else {
        document.getElementById("result").innerHTML = "Please fill all fields!";
        return;
    }

    let cycles = Math.floor(time / (studyTime + breakTime));

    let resultText = `
        Subject: ${subject} <br>
        Total Time: ${time} mins <br>
        Study Sessions: ${cycles} <br>
        Each Study: ${studyTime} mins <br>
        Break: ${breakTime} mins <br><br>
        ${message}
    `;

    document.getElementById("result").innerHTML = resultText;
}