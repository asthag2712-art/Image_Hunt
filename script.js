const accessKey = "YOUR_UNSPLASH_ACCESS_KEY";
//  logic
const searchForm = document.getElementById("search-form")
const searchBox = document.getElementById("search-box")
const searchResult = document.getElementById("search-result")
const ShowMoreBtn = document.getElementById("show-more-btn")

let keyword = "";
let page = 1;

async function searchImages() {
    keyword = searchBox.value;
    const url = `https://api.unsplash.com/search/photos?page=${page}&query=${keyword}
    // &client_id=${accessKey}&per_page=9`;
    const response = await fetch(url);
    const data = await response.json();

    // console.log(data);
    if(page === 1){
        searchResult.innerHTML = "";
    }
    // displaying the images
    const results = data.results;
    results.map((results)=>{
        const image = document.createElement("img");
        image.src = results.urls.small;
        const imageLink = document.createElement("a");
        imageLink.href  = results.links.html;
        imageLink.target = "_blank";

        imageLink.appendChild(image);
        searchResult.appendChild(imageLink);

    })
    ShowMoreBtn.style.display = "block";
    
        
}

searchForm.addEventListener("submit" , (e)=>{
    e.preventDefault();
    page = 1;
    searchImages();
});

ShowMoreBtn.addEventListener("click" , ()=>{
    page++;
    searchImages();
})