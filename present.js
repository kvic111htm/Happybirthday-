
var to = 'Joy!';
var gift_url = 'https://www.facebook.com/joyqt.004';
var gift_image_url = 'hot-girl.png';



var nametag = document.getElementById("nametag");
var present = document.getElementById("present");
var presentImage = document.getElementById("present-image");


function init() {
  
  var _giftLink, 
      _giftImg;
  
  if (gift_url) {
    _giftLink = document.createElement("a");
    _giftLink.href = gift_url;
    _giftLink.target = "_blank";
    presentImage.appendChild(_giftLink);
  }
  
  if (gift_image_url) {
    _giftImg = document.createElement("img");
    _giftImg.src = gift_image_url;
    if(_giftLink) {
      _giftLink.appendChild(_giftImg);
    } else {
      presentImage.appendChild(_giftImg);
    }
  }
    
  present.addEventListener("click", function(e){
    present.classList.toggle("open");
    document.getElementById('card').classList.add('card-show');
  }, false);
  
  
  
  nametag.innerText = to;
}

init();


<!-- Edited Message -->
<p>Chúc mừng sinh nhật Duyên nha 🎂 Chúc bà luôn vui vẻ, ngày càng xinh đẹp và mong những điều tốt đẹp nhất sẽ đến với bà ❤️</p>
<h1>Ngọc Duyên</h1>