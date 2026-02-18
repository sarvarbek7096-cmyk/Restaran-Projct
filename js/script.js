// import { transform } from "lodash"

window.addEventListener('DOMContentLoaded',()=>{
    const tabs=document.querySelectorAll('.tabheader__item'),
      tabcontents=document.querySelectorAll('.tab_content'),
      tabparent=document.querySelector('.tabheader__items')

function hedeTabContent(){
   tabcontents.forEach(Tabcontent => {
    Tabcontent.classList.add('hide') 
    Tabcontent.classList.remove('show') 

   })
   tabs.forEach(tab =>{
   tab.classList.remove('tabheader__item_active')
   
   })
}
function showtabContent(index = 0){
    tabcontents[index].classList.add('show','fade')
    tabcontents[index].classList.remove('hide')
    tabs[index].classList.add('tabheader__item_active')
}

hedeTabContent()
showtabContent()
tabparent.addEventListener('click',event =>{
    const target=event.target

    if (target && target.classList.contains('tabheader__item'))
        tabs.forEach((tab,index) =>{
          if (target===tab){
            hedeTabContent()
            showtabContent(index)
          }
        })
})
const loaderwrapper=document.querySelector('.wraper_loader')
console.log(loaderwrapper);

setTimeout(() => {
    loaderwrapper.style.display='none'
},100)

const dedline='2026-03-01'

   function getTimeRemaining(endtime){
    const time =Date.parse(endtime)-Date.parse(new Date())
    days=Math.floor(time/(1000*60*60*24))
    hours=Math.floor((time/(1000*60*60)) %24)
    minutes=Math.floor((time/(1000*60)) %60)
    seconds=Math.floor((time/1000) %60)
    return{
        totalTime: time,
        days,
        hours,
        minutes,
        seconds,
        }
    }
    function formatNumber(number){
        if(number >=0 &&number<10){
            return `0${number}`
        }
        else{
            return number
        }
    }
    function setClock(selector,endtime){
     const timer=document.querySelector(selector),
     days=timer.querySelector('#days'),
     hours=timer.querySelector('#hours'),
     minutes=timer.querySelector('#minutes'),
     seconds=timer.querySelector('#seconds'),
     timeInterval=setInterval(updateClock,1000)

     updateClock()
     function updateClock(){
        const time=getTimeRemaining(endtime)
        days.textContent= formatNumber(time.days)
        hours.textContent=formatNumber(time.hours)
        minutes.textContent=formatNumber(time.minutes)
        seconds.textContent=formatNumber(time.seconds)

        if( time.totalTime<=0){
            clearInterval(timeInterval)
        }
       }
    }

    setClock('.timer',dedline)
// Classlar
class OfferMenyu {
    constructor (src, alt, title, discp,discount,sale){
        this.src=src
        this.alt=alt
        this.title=title
        this.discp=discp
        this.discount=discount
        this.sale=sale
        this.parent=document.querySelector('.offers-items')
        this.formatToUSD()

    }

  formatToUSD(){
    this.discount=this.discount.toLocaleString("en-US", {style:"currency", currency:"USD"})
    this.sale=this.sale.toLocaleString("en-US", {style:"currency", currency:"USD"})
  }


  render(){
    const element=document.createElement('div')
    element.innerHTML=`
            <img src="${this.src}" alt="${this.alt}">
            <div>
              <h3>${this.title}</h3>
              <p>${this.discp}</p>
              <p><del>${this.discount}</del> <span class="primary-text">${this.sale}</span></p>
            </div>`
     
            this.parent.append(element)
  }
}
new OfferMenyu(
    "./img/offer1.png",
    "Quattro Pasta",
    "Quattro Pasta",
    "Lorem ipsum dolor sit amet, consectetur adipisicing elit. Nam, quibusdam.",
    55,20,
    ".offers-items"
) .render()
new OfferMenyu(
    "./img/offer2.png",
    "Vegertarian Pasta",
    "Vegertarian Pasta",
    "Lorem ipsum dolor sit amet, consectetur adipisicing elit. Nam, quibusdam.",
    65,50,
    ".offers-items"
) .render()
new OfferMenyu(
    "./img/offer3.png",
    "Quattro Pasta",
    "Gluten-Free Pasta",
    "Lorem ipsum dolor sit amet, consectetur adipisicing elit. Nam, quibusdam.",
    75,10,
    ".offers-items"
) .render()


// Clider
const slides=document.querySelectorAll('.offer__slide'),
prev=document.querySelector('.offer__slider-prev'),
next=document.querySelector('.offer__slider-next'),
total=document.querySelector('#total'),
current=document.querySelector('#current'),
slidesWrapper=document.querySelector('.offer__slider-wrapper'),
slidesInner=document.querySelector('.offer__slider__inner'),
width=window.getComputedStyle(slidesWrapper).width

let slideindex=1,
ofset = 0

slidesInner.style.width = 100*slides.length +"%"
slidesInner.style.display="flex"
slidesInner.style.transition='all 0.5s ease'
slidesWrapper.style.overflow="hidden"

slides.forEach(slide =>{
    slide.style.width=width
})
next.addEventListener("click",() => {
    if(ofset=== + width.slice(0,width.length -2 ) * (slides.length-1)){
        ofset=0
    } else{
       ofset+= +width.slice(0,width.length -2 ) 
    }
    slidesInner.style.transform=`translateX(-${ofset})px`
})

prev.addEventListener("click",() => {
    if(ofset=== 0 ){
        ofset=+width.slice(0,width.length -2 ) * (slides.length-1)
    } else{
       ofset+=-width.slice(0,width.length -2 ) 
    }
    slidesInner.style.transform = `translateX(-${ofset}px)`
})

shouSlide(slideindex)

if (slides.length<10){
    total.textContent=`0${slides.length}`
}
else{
    total.textContent=slides.length
}

function shouSlide(index){
    if (index>slides.length){
        slideindex=1
    } 
    if (index<1){
        slideindex=slides.length
    }    
    slides.forEach(slide => slide.style.display="none")
    slides[slideindex - 1].style.display="block"

    if (slides.length<10){
        current.textContent=`0${slideindex}`
    }
    else{
        current.textContent=slideindex
    }
}
function moveSlide(index){
    shouSlide(slideindex+=index)
}
prev.addEventListener("click",()=>{ moveSlide(-1)}) 

next.addEventListener("click",()=>{moveSlide(1)}) 
console.log(slidesInner);



})
  



