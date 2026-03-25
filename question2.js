const pics = document.getElementById("pics");
const actions = document.getElementById("actions");
const favorite = document.getElementById("favorites");
const images = document.querySelectorAll("#pics img");

let selectionOrder = 0;
let totalImages = Array.from(images).length;

images.forEach(function(image,index){
    image.dataset.index = index;
}) 

function actionsRecord(text) {
    const list = document.createElement("li");
    list.textContent = text;
    actions.appendChild(list);
    //console.log(actions);
}

function updateCounter() {
    const favPics = favorite.querySelectorAll("img").length;
    const remainingPics = totalImages - favPics;
    actionsRecord(`There are ${remainingPics} pics left`);

    if (favPics === totalImages) {
        actionsRecord("All images have been selected.")
    }
}

function revertToGallery() {
    const image = this;
    const initialIndex = Number(image.dataset.index);
    const currentPics = pics.querySelectorAll("img");

    selectionOrder--;

  
    let place = false;

    for (let i = 0; i < currentPics.length; i++) {
            if (Number(currentPics[i].dataset.index) > initialIndex) {
            pics.insertBefore(image, currentPics[i]);
            place = true;
            break;
        }
    }

  
    if (!place) {
        pics.appendChild(image);
    }

    
    image.removeEventListener("click", revertToGallery);

    actionsRecord(`Image ${image.alt} was removed from favorites`);
    updateCounter();
}

images.forEach(function(image) {
    image.title = image.alt

    image.addEventListener("click", function(){
        //favorite.appendChild(image);
        
        if (image.parentElement === pics) {
            selectionOrder++;

            favorite.appendChild(image);
            image.addEventListener("click", revertToGallery);
            
            //image.style.pointerEvents = "none";
            actionsRecord(`Image ${image.alt} was added to favourites: #${selectionOrder}`);
            updateCounter();

            // if (selectionOrder === totalImages) {
            //     actionsRecord("All images have been selected")
            // }
            //return;

        } else {
            selectionOrder--;
            const initialIndex = Number(image.dataset.index);
            const miniPics = pics.querySelectorAll("img");
            let placement = false;


            for (let i = 0; i < miniPics.length; i++) {
                if (Number(miniPics[i].dataset.index) > initialIndex) {
                    pics.insertBefore(image, miniPics[i]);
                    placement = true;
                    break;
                }  
            }

            if (!placement) {
                pics.appendChild(image);
            }
            // if (miniPics[initialIndex]) {
            //     pics.insertBefore(image, miniPics[initialIndex])
            // } else {
            //     pics.appendChild(image);
            // }

            // selectionOrder--;


            //favorite.appendChild(image);
            actionsRecord(`Image ${image.alt}  was added to favourites`);

            updateCounter();
        }
    });
});


