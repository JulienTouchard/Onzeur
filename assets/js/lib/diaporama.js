import { nextTrack, previousTrack } from "./audioManager.js";
import { catalogue } from "./catalogue.js";
import { statePlayBtn } from "./controls.js";
const initDiapo = () => {
    console.log("initDiapo");

    const diapo = document.getElementById("diapo");
    const dessus = document.getElementById("dessus");
    const dessous = document.getElementById("dessous");
    const titreDessus = document.getElementById("titreDessus");
    const titreDessous = document.getElementById("titreDessous");

    dessus.src = "./assets/img/cover/" + catalogue[0].cover;
    dessous.src = "./assets/img/cover/" + catalogue[0].cover;
    titreDessus.textContent = catalogue[0].titre;
    titreDessous.textContent = catalogue[0].titre;
    let mvtCss = "";

    const mc2 = new Hammer.Manager(diapo);
    const pinch = new Hammer.Pinch();
    mc2.add(pinch);
    mc2.on("pinch", (event) => {
        console.log(event);
    })
    const mc = new Hammer(diapo);
    mc.on('swipeleft swiperight pinch', (event) => {
        console.log(event);
        // une premiere condition pour detecter le geste de mon user
        if (event.type === "swipeleft") {
            mvtCss = "moveleft";
            // une seconde position pour gerer le currentTrack qui
            // va gerer le src de mon image à venir
            previousTrack();
            statePlayBtn();
            dessous.src ="./assets/img/cover/"+catalogue[currentTrack].cover;
            dessus.classList.add("transi", "moveleft");
            titreDessous.textContent = catalogue[currentTrack].titre;
            titreDessus.classList.add("transi", "moveleft");
            setTimeout(()=>{
                dessus.src ="./assets/img/cover/"+catalogue[currentTrack].cover;
                dessus.classList.remove("transi","moveleft");
                titreDessus.textContent = catalogue[currentTrack].titre;
                titreDessus.classList.remove("transi","moveleft");
            },500)
        } else if (event.type === "swiperight") {
            mvtCss = "moveright";
            // a l'inverse
            //url -> gerer par 
            nextTrack();
            statePlayBtn();
            dessous.src ="./assets/img/cover/"+catalogue[currentTrack].cover;
            dessus.classList.add("transi", "moveright");
            setTimeout(()=>{
                dessus.src ="./assets/img/cover/"+catalogue[currentTrack].cover;
                dessus.classList.remove("transi","moveright");
            },500)
        }


    })
}
export { initDiapo }