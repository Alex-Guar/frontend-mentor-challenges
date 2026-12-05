const navigation = document.querySelector(".l-navigation.phone");
const closeButton = document.querySelector(".navigation-close.phone");
const navigationPhoneOpenButton = document.querySelector(".header-hamburger-logo");
const navigationItems = Array.from(document.getElementsByClassName("navigation-item phone"));

const navigationHeader = document.querySelector(".navigation.header");

const animationSpeed = 0.5;

const responsiveDesignLaptop = window.matchMedia('(min-width: 64em)');


const handleQueryResponsive = e => {
  if (e.matches) {
    return true;
  } else {
    return false;
  }
};

let isLaptop = handleQueryResponsive(responsiveDesignLaptop);

function matchMediaWidth() {
  if (isLaptop) {
    navigationPhoneOpenButton.hidden = true;
    navigationHeader.hidden = false;
    navigation.hidden = true;
  } else {
    navigationPhoneOpenButton.hidden = false;
    navigationHeader.hidden = true;
  }
}
const updateSettingResponsive = () => {
  isLaptop = handleQueryResponsive(responsiveDesignLaptop);
  matchMediaWidth();
}

responsiveDesignLaptop.addEventListener("change", updateSettingResponsive);

matchMediaWidth();





function handleClose() {
  navigation.animate(
    [
      { transform: "translate3d(0, 0%, 0)", opacity: 1 },
      { transform: "translate3d(0, 10%, 15%)", opacity: 0 },
    ],
    {
      duration: 1000 * animationSpeed,
      fill: "forwards"
    },
  ).finished.then(() => { navigation.hidden = true; });
}

function handleOpen() {
  navigation.hidden = false
  navigation.animate(
    [
      { transform: "translate3d(0, 5%, 15%)", opacity: 0 },
      { transform: "translate3d(0, 0%, 0)", opacity: 1 },
    ],
    {
      duration: 1000 * animationSpeed,
      fill: "forwards"
    },
  );
}


function navigationCell() {


  navigationItems.forEach((item) => {
    item.addEventListener("click", (event) => {
      event.preventDefault();
      const classNames = item.classList;
      navigationItems.forEach((item) => {
        const classNames = item.classList;
        classNames.remove("navigation-item-selected");
      });
      classNames.add("navigation-item-selected");
      handleClose();
    });
  });


  navigationPhoneOpenButton.addEventListener("click", handleOpen);
  closeButton.addEventListener("click", handleClose);


}


export { navigationCell }
