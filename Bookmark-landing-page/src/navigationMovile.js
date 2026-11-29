const  navigatation = document.querySelector(".l-navigation.phone");


function navigatationCell() {
  navigatation.innerHTML = `
  <nav class="navigation phone">

    <div class="navigation-header phone">
      <img class="navigation-logo phone"
        src="/frontend-mentor-challenges/Bookmark-landing-page/src/assets/images/logo-bookmark_2.svg">
      <img class="navigation-close phone" 
        src="/frontend-mentor-challenges/Bookmark-landing-page/src/assets/images/icon-close.svg">
    </div>
    <div class="navigation-content phone">
      <ul class="navigation-items phone">

        <hr class="navigation-line phone"/>
        <li class="navigation-item phone"><a href="#features">FEATURES</a></li>

        <hr class="navigation-line phone"/>
        <li class="navigation-item phone"><a href="#">PRICING</a></li>

        <hr class="navigation-line phone"/>
        <li class="navigation-item phone"><a href="#contact">CONTACT</a></li>

        <hr class="navigation-line phone"/>
        <li class="navigation-item phone"><a href="#login"></a>LOGIN</li>
      </ul>

      <div class="navigation-social-media phone" id="contact">
        <img class="navigation-social-media-logo phone" src="./src/assets/images/icon-facebook.svg" alt="facebook">
        <img class="navigation-social-media-logo phone" src="./src/assets/images/icon-twitter.svg" alt="twitter">
      </div>
    </div>
  </nav>
`
    
}


export { navigatationCell }
