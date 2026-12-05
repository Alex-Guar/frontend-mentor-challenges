const questionItems = Array.from(document.getElementsByClassName("question-item"));

const ReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

let animationHiddenID;
let animationOpenAnswerID;

const handleQueryMotion = e => {
  if (e.matches) {
    return true;
  } else {
    return false;
  }
};

let isActivatedReducedMotion = handleQueryMotion(ReducedMotion);

const updateSettingUserAnimation = () => {
  isActivatedReducedMotion = handleQueryMotion(ReducedMotion);
}

ReducedMotion.addEventListener("change", updateSettingUserAnimation);

function lerp(minValue, maxValue, t) {
  let position = minValue + (maxValue - minValue) * t;
  return position
}


/**
- Activates the answer of questions with a slide move.
- @param {number} timestamp - time of the end of the previous frame.
- @param {number} startTimestamp - time when the first frame started.
- @param {number} duration - defines the time when the animation finishes.
- @param {number} startPosition - start value.
- @param {number} endPosition - state when the animation is going to finish.
- @param {Element} element - the DOM element that has the answer.
  */
function animateOpenAnswer(timestamp, startTimestamp, duration, endPosition, element, callbackUpdate) {
  element.style.overflow = "hidden";
  const progress = Math.min((timestamp - startTimestamp) / (duration * 1000), 1);
  const endPositionParse = Number.parseFloat(endPosition)
  const y = lerp(0, endPositionParse, progress);
  const computedStyleAnswer = window.getComputedStyle(element);
  const parseHeight = Number.parseFloat(computedStyleAnswer.height);

  if (parseHeight < endPositionParse) {
    const concatHeight = `${y}px`
    element.style.height = concatHeight;
    const IDRequest = window.requestAnimationFrame((frameTime) => { animateOpenAnswer(frameTime, startTimestamp, duration, endPosition, element, callbackUpdate) })
    callbackUpdate(IDRequest);
  } else {
    element.style.height = endPosition;
  }
}

function animateCloseAnswer(timestamp, startTimestamp, duration, startPosition, element, father, callbackUpdate) {

  element.style.overflow = "hidden";
  const progress = Math.min((timestamp - startTimestamp) / (duration * 1000), 1);
  const startPositionParse = Number.parseFloat(startPosition)
  const y = lerp(startPositionParse, 0, progress);
  const computedStyleAnswer = window.getComputedStyle(element);
  const parseHeight = Number.parseFloat(computedStyleAnswer.height);


  if (y !== 0) {
    const concatHeight = `${y}px`
    element.style.height = concatHeight;
    const IDRequest = window.requestAnimationFrame((frameTime) => { animateCloseAnswer(frameTime, startTimestamp, duration, startPosition, element, father, callbackUpdate) })
    callbackUpdate(IDRequest);

  } else {
    console.log("ed");
    father.open = false;
    element.style.height = "max-content";
  }
}


function updateIDHiddenAnswer(assignment) {
  animationHiddenID = assignment;
}


function updateIDOpenAnswer(assignment) {
  animationOpenAnswerID = assignment;
}

function componentQuestions() {
  questionItems.forEach((question) => {

    const questionHeader = question.children.item(0);
    const questionIcon = questionHeader.children.item(1);
    const questionAnswer = question.children.item(1);
    const computedStyleAnswer = window.getComputedStyle(questionAnswer);

    questionHeader.addEventListener("click", (e) => {
      e.preventDefault();

      if (question.open) {

        console.log("closing");
        if (isActivatedReducedMotion) {
          questionIcon.style.backgroundColor = "hsl(231, 69%, 60%)";
          questionIcon.style.transform = "rotate(0deg)";

          question.open = false;

        } else {

          questionIcon.animate([
            { transform: "rotate(180deg)", },
            { transform: "rotate(0)", backgroundColor: "hsl(231, 69%, 60%)" },
          ],
            {
              duration: 1000 * 0.5,
              fill: "forwards"
            })

          window.cancelAnimationFrame(animationHiddenID);
          const startTimestamp = document.timeline.currentTime;
          const startPosition = computedStyleAnswer.height;
          window.requestAnimationFrame((timestamp) => {
            animateCloseAnswer(timestamp, startTimestamp, 0.5, startPosition, questionAnswer, question, updateIDHiddenAnswer)
          });
        }



      } else {
        question.open = true;

        if (isActivatedReducedMotion) {

          // animation icon
          questionIcon.style.backgroundColor = "#FA5959";
          questionIcon.style.transform = "rotate(180deg)";
        } else {
          questionIcon.animate([
            { transform: "rotate(0)", },
            { transform: "rotate(180deg)", backgroundColor: "#FA5959" },
          ],
            {
              duration: 1000 * 0.5,
              fill: "forwards"
            })
          window.cancelAnimationFrame(animationOpenAnswerID)
          const startTimestamp = document.timeline.currentTime;
          const endPosition = computedStyleAnswer.height;
          questionAnswer.style.height = 0;
          window.requestAnimationFrame((timestamp) => {
            animateOpenAnswer(timestamp, startTimestamp, 0.5, endPosition, questionAnswer, updateIDOpenAnswer)
          });

        }
        console.log("opening");
      }

      questionAnswer.hidden;
    });


    question.addEventListener("toggle", () => {

    });
  });
}
export { componentQuestions }
