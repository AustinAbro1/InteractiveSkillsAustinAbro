//alert("HELLO FROM APP.JS!")
var skills1 = [
    "C++", 
    "C#", 
    "Java", 
    "JavaScript", 
    "Python", 
    "SQL", 
    "TypeScript",
    "Flutter with Dart",
    "Git", 
    "HTML", 
    "JavaFX",
]

var skills2 = [
      "Linux",
      "Microsoft Suite", 
      "Postman", 
      "Python Django",
      "Android Studio", 
      "Apache NetBeans", 
      "IntelliJ", 
      "Visual Studio",
      "Communication",
      "Teamwork",

]

var btn = document.querySelector("button");
var skillsLeft = document.querySelector("#skillsLeft");
var skillsRight = document.querySelector("#skillsRight");
var statusMsg = document.querySelector("#statusMsg");
var levelFill = document.querySelector(".levelFill");

var index = 0;
var index2 = 0;
var level = 0;

btn.addEventListener("click", function(){
    if(index < skills1.length) {
        var li = document.createElement("li");
        li.textContent = skills1[index];
        skillsLeft.appendChild(li);
        index++;
        level++;
        levelFill.style.width = `${level * (100/21)}%`;
        levelFill.textContent = `Level ${level}`;
        
        statusMsg.textContent = "He is now level " + level + "!";
    }
    else if(index2 < skills2.length){
        var li = document.createElement("li");
        li.textContent = skills2[index2];
        skillsRight.appendChild(li);
        index2++;
        level++;
        levelFill.style.width = `${level * (100/22)}%`;
        levelFill.textContent = `Level ${level}`;
        statusMsg.textContent = "He is now level " + level + "!";
    }
    else if(index2 == skills2.length){
        statusMsg.textContent = "Level 22" + " Pending "
        btn.textContent = "Reset Skills";
        index2+=1
    }
    else{
        levelFill.textContent = `Level 0`;
        levelFill.style.width = `0%`;
        index = 0;
        index2 = 0;
        level = 0;
        btn.textContent = "Upgrade!";
        skillsLeft.innerHTML = "";
        skillsRight.innerHTML = "";
        statusMsg.textContent = "Click the button to upgrade him!";
    }
});