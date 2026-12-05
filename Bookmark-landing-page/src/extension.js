const cardExtension = Array.from(document.getElementsByClassName("extension"));


const ReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
const animationPromisesCard = []

const handledQueryMotion = e => {
  if (e.matches) {
    return true;
  } else {
    return false;
  }
};

let isActivatedReduceMotion = handledQueryMotion(ReducedMotion);

const updataSettingUserAnimation = () => {
  isActivatedReduceMotion = handledQueryMotion(ReducedMotion);

  animationPromisesCard.forEach((promisesAnimation) => {
    if (isActivatedReduceMotion) {
      promisesAnimation.cancel();
    } else {
      promisesAnimation.play();
    }
  });

}

ReducedMotion.addEventListener("change", updataSettingUserAnimation);

function animationCard() {
  cardExtension.forEach((card) => {

    const subject = new ViewTimeline({
      subject: card,
      axis: "block",
    });

    let animation = card.animate(
      [
        { opacity: 0 },
        { opacity: 1 }
      ],
      {
        fill: "both",
        rangeEnd: "entry",
        timeline: subject,
      }
    );
    animation.cancel();

    if (isActivatedReduceMotion) {
      animation.cancel();
      animationPromisesCard.push(animation);
    } else {
      animation.play();
      animationPromisesCard.push(animation);
    }

  });
}

function componenteExtension() {
  animationCard();
}

export { componenteExtension }
