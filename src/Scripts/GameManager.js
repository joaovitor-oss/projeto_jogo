import { Input } from './Input.js';
import { Time } from './Time.js';
export class GameManager {
 isPaused = false;
 pauseMenu = null;
 #pausePressed = false;

 update() {
   const pause = Input.getButton('Pause'); 
   if (pause && !this.#pausePressed) {
     this.isPaused = !this.isPaused;
     if (this.isPaused) { this.pauseGame(); }
     else { this.resumeGame(); }
  }
  this.#pausePressed = pause;
}
 pauseGame() {
   Time.timeScale = 0;
   if (this.pauseMenu) this.pauseMenu.hidden = false;
   
 }

 resumeGame() {
  Time.timeScale = 1;
  if (this.pauseMenu) this.pauseMenu.hidden = true; 
 }

}