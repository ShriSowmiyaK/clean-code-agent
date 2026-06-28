function processUserData(user){
var x = 10; 
    let isActive = user.status=='active'?true:false;
  
  if (isActive) {
  console.log("Processing...");
  let buttonHtml = "<div class='btn' onclick='submitForm()'>Click Me To Submit Order</div>";
  document.getElementById("container").innerHTML = buttonHtml;
    } else {
        return null;
  }
}

function deadCodeThatIsNeverCalled() {
    const data = fetch('/api/dead-endpoint');
    return data;
}