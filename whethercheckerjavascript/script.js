API_KEY=`6841def6df99d6e30a97ece4ec875db4`
const cityInput=document.querySelector("#cityInput")
const searchBtn=document.querySelector("#searchBtn")
const error=document.querySelector("#error")
const whetherinfo=document.querySelector("#whetherInfo")
const cityName=document.querySelector("#cityName")
const condition=document.querySelector("#condition")
const temprature=document.querySelector("#temprature")
const windspeed=document.querySelector("#windspeed")
const humidity=document.querySelector("#humidity")


searchBtn.addEventListener("click",fetchwhether)


async function fetchwhether() {
  const  city=cityInput.value.trim();
  if(!city){
    displayerror(" please enter your city name");
    return;
  }
 
  const url=`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`
  try{
    const response=await fetch(url)
    if(!response.ok)
    {
        throw new Error("city not found")
    }
    const data=await response.json();
   displayWhether(data);
  }catch(error){
    displayerror("incorrect city name")

  }
}
function displayerror(message)
{
    error.textContent=message;
    error.style.display="block";
    whetherinfo.classList.add("hidden");
}

function displayWhether(data)
{
    error.style.display="none";
    whetherinfo.classList.remove("hidden")
    
cityName.textContent=data.name;
const maincondtion=data.weather[0].main

if(maincondtion==="Rain")
{
    condition.innerHTML=`<i class="fa-light fa-cloud-rain"></i> it is raining `
}
else
{
const data1=data.weather[0].description;
const whethercondition=data.weather[0].description.charAt(0).toUpperCase()+data1.slice(1)
condition.innerHTML=`<i class="fa-solid fa-cloud"></i> ${whethercondition} it is not raining`
}

 temprature.textContent=`${data.main.temp}°C`;
  windspeed.textContent=`${data.wind.speed}m/s`;
  humidity.textContent=`${data.main.humidity}%`;



}