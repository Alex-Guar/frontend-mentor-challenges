const cardExtension = Array.from(document.getElementsByClassName("extension"));


const ReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');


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
}

ReducedMotion.addEventListener("change", updataSettingUserAnimation);


function componenteExtension() {

  cardExtension.forEach((card) => {
    if (isActivatedReduceMotion) {
      card.style.opacity = 1;
    } else {
      const subject = new ViewTimeline({
        subject: card,
        axis: "block",
      });
      card.animate(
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
    }
  });
}

export { componenteExtension }
