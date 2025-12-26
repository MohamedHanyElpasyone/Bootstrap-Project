const noifications =document.querySelector(".noifications")
const list =document.querySelector(".list")
const buttonOfGroups=document.querySelector(".socialActivites button:nth-child(1)")
const buttonOfEvents=document.querySelector(".socialActivites button:nth-child(3)")
const groups=document.querySelector(".groups")
const events=document.querySelector(".events")
const btns=document.querySelectorAll(".socialActivites button")
const content=document.querySelectorAll(".content")
const interests=document.querySelector(".interests")
const xButton=document.querySelector(".xButton")
const popupNofcate=document.querySelector(".popupNofcate")
const container=document.querySelector(".container")

noifications.addEventListener("mouseout",()=>{
   list.style.display="none"
})
noifications.addEventListener("mouseover",()=>{
   list.style.display="block"
})


for(let c=0;c<=2;c++){
btns[c].addEventListener("click",()=>{
 
  btns[c].classList.toggle("active")
  content[c].classList.toggle("d-none")
})
}


function interest(interest,background,br){
interests.innerHTML+=`<span style=background:${background};>${interest}</span> ${br}`
}

interest("News","#263238","")
interest("W3Schools","#37474f","")
interest("Labels","#455a64","")
interest("Games","#54656B","<br>")
interest("Friends","#607d8b","")
interest("Games","#78909c","")
interest("Friends","#90A4AE","")
interest("Food","#b0bec5","<br>")
interest("Design","#cfd8dc","")
interest("Art","#e1e9ecff","")
interest("Photos","#eaf1f4ff","")


  

function resection(posterName,posterImage,postTime,postContent,contentBeforeTheText){
 container.innerHTML+=`
    <section class="posts">
     <div class="d-flex">
      <div class="imgContainer w-25 h-25 pt-4" style="height: 500px;">
        <img src="${posterImage}" alt="" class="img-fluid w-h-35 rounded-circle">
        <span class="fs-5 pl-2">${posterName}</span>
      </div><!--imgContainer-->
      <span class="position-relative mt-3 ml-auto text-opacity-75 text-dark">${postTime}</span>
     </div>
    <hr class="thinLine">
    ${contentBeforeTheText}
    <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.</p>
   <div class="postContent">
    ${postContent}
   </div> 
    <button class="py-1 px-2 mt-3 mb-3"><i class="fa-solid fa-thumbs-up"></i> Like</button>
    <button class="py-1 px-3"><i class="fa-solid fa-comment"></i> Comment</button>
    </section><!--posts-->`
}
resection("John Doe","https://www.w3schools.com/w3images/avatar2.png","1 min","<img src='/imgs/lights.jpg' alt='' class='w-40'/> <img src='/imgs/nature.jpg' alt='' class='w-40 ml-3'/>","")
resection("Jane Doe","./imgs/personsImages/poster2Image.png","16 min","","")
resection("Angie Jane","./imgs/personsImages/poster3Image.png","32 min","","<p>Have you seen this?</p> <img src='./imgs/nature.jpg' alt='dd' class='w-100 mb-4'/>")
https://www.w3schools.com/w3images/avatar2.png

///////////////////////////////////////////////

xButton.addEventListener("click",()=>{
  popupNofcate.className="d-none"
})







