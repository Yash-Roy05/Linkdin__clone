let profileMenu = document.getElementById("profileMenu");

function toggleMenu() {
  profileMenu.classList.toggle("open-menu");
}


/*FOR-SHOW MORE ICON*/ 

let sideActivity = document.getElementById("sidebarActivity");
let moreLink = document.getElementById("showMoreLink");

function toggleActivity(){
  sideActivity.classList.toggle("open-activity");

  if(sideActivity.classList.contains("Open-activity")){
    moreLink.innerHTML = "Show more <b>+</b>";
  }
  else{
    moreLink.innerHTML = "Show less <b>-</b>";
  }
}