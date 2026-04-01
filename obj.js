const image = document.getElementById("image");
const text1 = document.getElementById("text1");
const text2 = document.getElementById("text2");
const buttonsDiv = document.getElementById("buttons");
let audio = new Audio();
 // vanilla js constructor which is a new html audio element

class Scene {
    constructor(imagePath, text1, text2) {
        this.imagePath = imagePath;
        this.text1 = text1;
        this.text2 = text2;
        this.children = [];
    }

    // add child nodes to the scene
    setChildren(children){
        this.children = children;
    }

    // clear all buttons on the scene and add one button for each child
    loadChildrenButtons() {
        buttonsDiv.innerHTML = "";
        for (let i = 0; i < this.children.length; i++) {
            let newButton = document.createElement("button");
            newButton.innerText = "option" + (i + 1);
            
            newButton.addEventListener("click", () => this.exitScene());
            // because js bad you can't simply pass this.children[i].renderScene
            // you have to use an arrow function so the reference to "this" is not lost
            newButton.addEventListener("click", () => this.children[i].renderScene());
            buttonsDiv.appendChild(newButton);
        }
    }
    renderScene() {
        image.src = this.imagePath;
        text1.innerText = this.text1;
        text2.innerText = this.text2;

        this.loadChildrenButtons();
    }

    // called once a new button is clicked
    exitScene() {
        // later functionality if you need it :)
    }
}

class MusicScene extends Scene {
    constructor(imagePath, text1, text2, audioPath) {
        super(imagePath, text1, text2);
        this.audioPath = audioPath;
    }
    renderScene() {
        super.renderScene();
        audio.src = this.audioPath;
        audio.play();
    }
    exitScene() {
        audio.pause();
    }
}

let rootScene = new Scene("./image1.webp", "test test test", "hello wurld");
let choiceA = new MusicScene("./image2.jpg", "this is the second test", "this is the second text", "./Dreamy_20Flashback.mp3");
let choiceB = new MusicScene("./image3.jpg", "a third test despite everything", "waooww", "./Investigations.mp3");

// add child nodes
rootScene.setChildren([choiceA, choiceB]);
choiceA.setChildren([rootScene, choiceB]);
choiceB.setChildren([choiceA, choiceB]);
rootScene.renderScene();



