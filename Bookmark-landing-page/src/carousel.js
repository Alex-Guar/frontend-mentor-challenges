const carousel = document.getElementById("descriptions-carousel");
const carouselItems = Array.from(document.getElementsByClassName("feature-card"));
const tagsLinks = Array.from(document.getElementsByClassName("feature-link"));
const tagsItems = Array.from(document.getElementsByClassName("features-item"));

const ReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

let IDAnimationScroll;
let IDAnimationOpacity;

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


function selectTagItem(itemTag) {
  tagsItems.forEach((item) => {
    const tag = item.dataset.tag
    if (itemTag !== tag) {
      item.classList.remove("features-item-isSelected");
    } else {
      item.classList.add("features-item-isSelected");
    }
  });
}

function getIDTag(e) {
  const hrefAttribute = e.target.href
  const pattern = new RegExp('#feature[1-9]', 'g');
  const hrelfFinded = hrefAttribute.match(pattern)[0];
  const idFinded = hrelfFinded.slice(1);
  return idFinded;
}

function showCrouselItem(idFinded) {
  carouselItems.forEach((item) => {
    const idItem = item.id;
    if (idFinded !== idItem) {
      item.hidden = true;
      item.style.opacity = 0;
    } else {
      item.hidden = false;
      item.style.opacity = 1;
    }
  })
}

/**
  * Determine the position of the Item carousel
  * @param {str} elementID - Id that is finded 
  * @returns {number} the coord where is id element
  */
function getPositionElement(elementID) {
  let position;
  carouselItems.forEach((item) => {
    if (item.id === elementID) {
      position = item.getBoundingClientRect();
    }
  })
  return position.top
}

function lerp(minValue, maxValue, t) {
  let position = minValue + (maxValue - minValue) * t;
  return position
}


/**
  * activate fadeIN effect on an element
  *
  * @param {number} timestamp - time of ending of each of previos frame.
  * @param {number} starTimestamp - time when the first frame started.
  * @param {number} duration - time when end the animation.
  * @param {Element} element - the element that receive the effet.
  *
  */
function fadeIn(timestamp, starTimestamp, duration, element, updateCallback) {
  const progress = Math.min((timestamp - starTimestamp) / (duration * 1000), 1); // animation-timing-function: linear
  if (progress < 1) {
    element.style.opacity = progress;
    const IDRequest = requestAnimationFrame((t) => fadeIn(t, starTimestamp, duration, element, updateCallback));
    updateIDAnimationOpacity(IDRequest);
  } else {
    element.style.opacity = 1;
  }
}


function updateIDAnimationOpacity(assignment) {
  IDAnimationOpacity = assignment;
}


/**
  *  change the position of window in vertical direction
  *
  * @param {number} timestamp - time of ending of each of previos frame.
  * @param {number} starTimestamp - time when the first frame started.
  * @param {number} duration - time when end the animation.
  * @param {number} starPostion - pixels where is the scroll.
  * @param {number} endPostion - pixels where must to finish the scroll effect.
  *
  */
function animateScrolY(timestamp, startTimestamp, duration, startPosition, endPosition, updateCallback) {
  const progress = Math.min((timestamp - startTimestamp) / (duration * 1000), 1);
  const easyingFunction = Math.sin((Math.PI / 2) * progress);
  const y = lerp(startPosition, endPosition, easyingFunction);

  if (progress < 1) {
    window.scroll(0, y);
    const IDRequest = requestAnimationFrame((frameTime) => animateScrolY(frameTime, startTimestamp, duration, startPosition, endPosition, updateCallback))
    updateCallback(IDRequest);
  }
}

function updateIDAnimationScrool(assignment) {
  IDAnimationScroll = assignment;
}

function handledClick() {
  tagsLinks.forEach((link) => {
    link.addEventListener("click", (e) => {
      e.preventDefault();
      const elementID = getIDTag(e);
      selectTagItem(elementID);
      showCrouselItem(elementID);
      const selectedElement = document.getElementById(elementID);
      window.cancelAnimationFrame(IDAnimationScroll);
      window.cancelAnimationFrame(IDAnimationOpacity);
      const startPosition = window.scrollY;
      const elementPosition = carousel.getBoundingClientRect().top;
      const endPosition = startPosition + elementPosition;
      const startTimestamp = document.timeline.currentTime;

      if (isActivatedReduceMotion) {
        window.scroll(0, endPosition);
        selectedElement.style.opacity = 1;
      } else {
        const duration = 1; // seconds 
        IDAnimationScroll = requestAnimationFrame(
          (t) => animateScrolY(t, startTimestamp, duration, startPosition, endPosition, updateIDAnimationScrool));
        IDAnimationOpacity = requestAnimationFrame(
          (t) => fadeIn(t, startTimestamp, duration, selectedElement, updateIDAnimationOpacity));
      }

    })
  })
}

function componentCarousel() {
  selectTagItem("feature1");
  showCrouselItem("feature1");
  handledClick();

}










export { componentCarousel }
