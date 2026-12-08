// Componente "Animator": mostra a animação do estado atual do controller
// e muda de estado quando a condição de uma transição se verifica
export class Animator {
  currentState = '';
  parameters = {speed: 0};
  #controller;
  #image = 0;
  #time = 0;
  
  constructor(object, controller) {
    this.object = object;
    this.object.userData.animator = this;
    this.#controller = controller;
    this.parameters = { ...controller.parameters };
    this.#changeState(Object.keys(controller.states)[0]);
  }
 
  // Muda diretamente para um estado (ex.: play('dead')), ignorando as transições
  play(name) {
    if (this.currentState !== name) this.#changeState(name);
  }

  // Altera o valor de um parâmetro (ex.: setFloat('speed', 1))
  setFloat(name, value) {
    this.parameters[name] = value;
  }
 
  update(dt) {
    // 1) transições: há alguma que saia do estado atual e cuja condição se verifique?
    for (const transition of this.#controller.transitions ?? []) {
      if (transition.from === this.currentState && this.#check(transition)) {
        this.#changeState(transition.to);
        break;
      }
    }
 
    // 2) animação: passa à imagem seguinte quando chega o momento
    const animation = this.#controller.states[this.currentState];
    this.#time += dt;
 
    while (this.#time >= 1 / animation.imagesPerSecond) {
      this.#time -= 1 / animation.imagesPerSecond;
      this.#image++;
      
      if (this.#image >= animation.images.length) {
        // chegou ao fim: recomeça (loop) ou fica parada na última imagem
        this.#image = animation.loop ? 0 : animation.images.length - 1;
      }
    }
 
    this.object.material.map = animation.images[this.#image];
 }
  #check(transition) {
    const value = this.parameters[transition.parameter];
    if (transition.condition === 'greater') return value > transition.value;
    if (transition.condition === 'less') return value < transition.value;
    if (transition.condition === 'equals') return value === transition.value;
    return false; // sem condição, a transição nunca acontece
  }
 
  #changeState(name) {
    this.currentState = name;
    this.#image = 0;
    this.#time = 0;
    this.object.material.map = this.#controller.states[name].images[0];
  }
}
