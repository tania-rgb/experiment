
function checkGrade() {

    let score = document.getElementById("score").value;
    let grade;

    if (score >= 80) {
        grade = "A";
        
    } 
    else if (score >= 70) {
        grade = "B";
    } 
    else if (score >= 60) {
        grade = "C";
    } 
    else {
        grade = "F";
    }

    document.getElementById("grades").innerHTML = "Your grade : " + grade;
}
