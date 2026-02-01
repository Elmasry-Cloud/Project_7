// open Setting-Box

let settingBox = document.querySelector(".setting-box")
let settingBoxGear = document.querySelector(".setting-box .gear")

settingBoxGear.addEventListener("click" , function(){
    this.classList.toggle("fa-spin")
    settingBox.classList.toggle("open")
})

// Change Colors

let colorsLi = document.querySelectorAll(".colors li")
let localStorageColor = localStorage.getItem("color")

if(localStorageColor !== null){

    // Get Localstorage
    document.documentElement.style.setProperty("--main-color" , localStorageColor)

    colorsLi.forEach(function(el){

        // Remove Active Class From All el
        el.classList.remove("active")

        // Add Active Class To Current Color
        if(el.dataset.color === localStorageColor){
            el.classList.add("active")
        }
    })
}

// Get Localstorage
// document.documentElement.style.setProperty("--main-color" , localStorage.getItem("color"))

colorsLi.forEach(function(li){
    li.addEventListener("click" , function(e){
        let color = e.target.dataset.color
        document.documentElement.style.setProperty("--main-color" , color)
        // Remove Active Class
        colorsLi.forEach(function(el){
            el.classList.remove("active")
        })
        // Add Active Class
        this.classList.add("active")

        // Add To localstorage
        localStorage.setItem("color" , color)
    })
})


// Random BackGround

let option = document.querySelectorAll(".option span")

let backGroundOption = true
let interval;

let backGroundLocal = localStorage.getItem("backGround-option")

if(backGroundLocal !== null){

    console.log(backGroundLocal)
    console.log(typeof backGroundLocal)

    if(backGroundLocal === 'true'){
        backGroundOption = true;
    }else{
        backGroundOption = false;
    }

    // Remove Active Class
    option.forEach(function(e){
        e.classList.remove("active")
        if(backGroundLocal === "true"){
            document.querySelector(".option .yes").classList.add("active")
        } else{
            document.querySelector(".option .no").classList.add("active")
        }
    })
}

option.forEach(function(span){
    span.addEventListener("click" , function(){
        // Remove Active Class
        option.forEach(function(e){
            e.classList.remove("active")
        })
        // Add Active Class
        this.classList.add("active")

        if(this.dataset.option === "yes"){
            backGroundOption = true
            backInterval()
            localStorage.setItem("backGround-option" , true)
        }else{
            backGroundOption = false
            clearInterval(interval)
            localStorage.setItem("backGround-option" , false)
        }
    })
})

"==============================================================================================="
// nav-bullets

let bullets = document.querySelectorAll(".nav-bullets .bullets")

bullets.forEach(function(bullet){
    bullet.addEventListener("click" , (e) => {
        document.querySelector(e.target.dataset.sec).scrollIntoView({
            behavior: "smooth"
        })
    })
})

// Show Or Hide Bullets

let optionBul = document.querySelectorAll(".option-bul span")

let optionBulLocalSto = localStorage.getItem("option-Bulllets")

let navBullets = document.querySelector(".nav-bullets")

if(optionBulLocalSto !== null){
    optionBul.forEach(function(e){
        e.classList.remove("active")
        // if(optionBulLocalSto === "block"){
        //     document.querySelector(".option-bul .block").classList.add("active")
        // }else{
        //     document.querySelector(".option-bul .none").classList.add("active")
        // }
    })
    if(optionBulLocalSto === "block"){
        // navBullets.style.display = "block"
        navBullets.style.display = optionBulLocalSto
        document.querySelector(".option-bul .block").classList.add("active")
    }else{
        // navBullets.style.display = "none"
        navBullets.style.display = optionBulLocalSto
        document.querySelector(".option-bul .none").classList.add("active")
    }
}

optionBul.forEach(function(bullet){
    bullet.addEventListener("click", function(){
        optionBul.forEach(function(e){
            e.classList.remove("active")
        })
        this.classList.add("active")
        if(this.classList === "block"){
            navBullets.style.display = this.dataset.display
            localStorage.setItem("option-Bulllets" , this.dataset.display)
        }else{
            navBullets.style.display = this.dataset.display
            localStorage.setItem("option-Bulllets" , this.dataset.display)
        }
    })
})

"==============================================================================================="
// Change landingPage Image

let landingPage = document.querySelector(".landing-page")
let bgImages = ["bg1.jpg" , "bg2.jpg" , "bg3.jpg" , "bg4.jpg"]

function backInterval(){
    interval = setInterval(function(){
        let random = Math.floor(Math.random() * bgImages.length)
        landingPage.style.backgroundImage = "url('images/" + bgImages[random] + "')"
    }, 3000)
}
backInterval()
"==============================================================================================="
// Go Up

let goUp = document.getElementById("up")

window.addEventListener("scroll" , function(){
    if(window.pageYOffset > 300){
        goUp.classList.add("show")
    }else{
        goUp.classList.remove("show")
    }
})
// goUp.addEventListener("click" , function(){
//     landingPage.scrollIntoView({behavior: "smooth"})
// })

goUp.onclick = function(){
    window.scrollTo({
        top: 0 ,
        behavior: "smooth"
    })
}
"==============================================================================================="
// show links

let bar = document.querySelector(".bar")
let links = document.querySelector(".links")

bar.addEventListener("click" ,function(e){
    e.stopPropagation()
    links.classList.toggle("click")
})

// click Anywhere To close Links Menu
document.addEventListener("click" , function(e){
    if(e.target !== bar && e.target !== links){
        if(links.classList.contains("click")){
            links.classList.toggle("click")
        }
    }
})
// Stop Propagation On Menu
links.onclick = function(e){
    e.stopPropagation()
}

let allLinks = document.querySelectorAll(".links li a")

allLinks.forEach(function(li){
    li.addEventListener("click" , function(){
        allLinks.forEach(function(e){
            e.classList.remove("active")
        })
        this.classList.add("active")
    })
})

// Go To Link

allLinks.forEach(function(link){
    link.addEventListener("click" , (e) => {
        // (منع الحدث الافتراضي للنك)
        e.preventDefault()

        document.querySelector(e.target.dataset.sec).scrollIntoView({
            behavior: "smooth"
        })
    })
})


"==============================================================================================="
// Skills =>> Scroll Animation 

let progSpan = document.querySelectorAll(".skills .prog span")
let skills = document.querySelector(".skills")

// progSpan.forEach(function(span){
//     span.style.width = span.dataset.prog
// })

window.onscroll = function(){
    // Skills OfsetTop
    let skillsOffsetTop = skills.offsetTop // =>> (ارتفاع الصفحه من البدايه الى بدايه اول السيكشن)
    // console.log(skillsOffsetTop)

    // Skills Outer Height
    let skillsOuterHeight = skills.offsetHeight // =>> (ارتفاع السيكشن نفسه)
    // console.log(skillsOuterHeight)

    // Window Height
    let windowHeight = this.innerHeight // =>> (ارتفاع الصفحه المعروضه)
    // console.log(windowHeight)

    // Window ScrollTop
    let windowScrollTop = this.pageYOffset // =>> (ارتفاع ال scroll الذى تم حدوثه)
    // console.log(windowScrollTop)

    if(windowScrollTop >= (skillsOffsetTop + skillsOuterHeight - windowHeight)){
        progSpan.forEach(function(span){
            span.style.width = span.dataset.prog
        })
    }
}

"==============================================================================================="
// Gallery Section

let galleryImg = document.querySelectorAll(".gallery img")

galleryImg.forEach((img) => {
    img.addEventListener("click", (e) => {
        // Create Popup Overlay
        let popupOverlay = document.createElement("div")
        popupOverlay.classList.add("popup-overlay")
        document.body.appendChild(popupOverlay)

        // Create Popup Box
        let popupBox = document.createElement("div")
        popupBox.classList.add("popup-box")
        document.body.appendChild(popupBox)

        if(img.alt !== null){
            // Create Text Inside popupBox
            let popupBoxHeading = document.createElement("h3")
            let popupBoxHeadingText = document.createTextNode(img.alt)
            popupBoxHeading.appendChild(popupBoxHeadingText)
            // Add popupBoxHeading Inside  popupBox
            popupBox.appendChild(popupBoxHeading)
        }

        // Create Img Inside popupBox
        let popupBoxImg = document.createElement("img")
        // Add popupBoxImg Inside  popupBox
        popupBox.appendChild(popupBoxImg)
        popupBoxImg.src = img.src

        // Create Close Button Inside popupBox
        let popupBoxClose = document.createElement("span")
        popupBoxClose.classList.add("button-close")
        let popupBoxCloseText = document.createTextNode("X")
        popupBoxClose.appendChild(popupBoxCloseText)
        // Add popupBoxClose Inside  popupBox
        popupBox.appendChild(popupBoxClose)
        // Close popupOverlay And popupBox
        popupBoxClose.addEventListener("click", (e) => {
            // Remove popupBox
            popupBox.remove()
            // Remove popupOverlay
            popupOverlay.remove()
        })
    })
})

"==============================================================================================="
// Reset Localstorage

document.querySelector(".resert-option").onclick = function(){
    // localStorage.clear()
    localStorage.removeItem("color")
    localStorage.removeItem("backGround-option")
    localStorage.removeItem("option-Bulllets")
    // Reload window
    window.location.reload()
}