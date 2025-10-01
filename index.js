const inputField = document.getElementById('inputs');
const displayButton = document.getElementById('btn');
const displayField = document.getElementById('verified-network-img');

displayButton.addEventListener('click', handleButtonClick);

function handleButtonClick(){
  const inputs = inputField.value.trim();

  if(inputs.length > 13){
    alert("Invalid Nigerian Number");
    return;
  }
  const sliced = inputs.slice(0, 6);
  if(sliced === "234803" || sliced === "234806" || sliced === "234703" || sliced === "234706" || sliced === "234810" || sliced === "234813" || sliced === "234814" || sliced === "234816" || sliced === "234819" || sliced === "234903" || sliced === "234906" || sliced === "234913" || sliced === "234916" || sliced === "234704"){
    displayField.innerHTML = `<img src ="mtn-new-logo.svg" alt = "MTN" style = "width: 150px; height: 150px; padding: 15px; border-radius: 100%"  />`
  }else if(sliced === "234802" || sliced === "234808" || sliced === "234708" || sliced === "234701" || sliced === "234812" || sliced === "234902" || sliced === "234907" || sliced === "234901" || sliced === "234912"){
    displayField.innerHTML = `<img src ="Airtel.png" alt = "AIRTEL" style = "width: 150px; height: 150px; padding: 15px; border-radius: 100%" />`
  }else if(sliced === "234805" || sliced === "234807" || sliced === "234705" || sliced === "234811" || sliced === "234815" || sliced === "234905" || sliced === "234915"){
    displayField.innerHTML = `<img src ="glo.png" alt = "GLOL" style = "width: 150px; height: 150px; padding: 15px; border-radius: 100%" />`
  }else if(sliced === "234809" || sliced === "234817" || sliced === "234818" || sliced === "234909" || sliced === "234908"){
     displayField.innerHTML = `<img src ="9Mobile.jpg" alt = "AIRTEL" style = "width: 150px; height: 150px; padding: 15px; border-radius: 100%" />`
  }else{
     displayField.innerHTML = `<p style= "padding: 10px;">Unknown Nigeria Network </p>`
  }
  console.log(sliced)
}

