let search_ = () => {
    let output = document.getElementById("output")
    output.innerHTML = " "
    let input_ = document.getElementById("input_").value
    if (input_ == '') {
        alert("Search is Empty")
    }

    else {
        fetch(`https://www.themealdb.com/api/json/v1/1/search.php?s=${input_}`)
            .then(response => response.json())
            .then(data => {

                if (data.meals == "no data found") {
                    output.innerText = "Not Found"
                    return;
                }
                else {
                    console.log(data)
                    data.meals.forEach((element) => {
                        let div = document.createElement("div")
                        div.classList.add("output_")

                        let img = document.createElement("img")
                        img.classList.add("output_img", "mb-2")
                        img.src = element.strMealThumb
                        let p = document.createElement("p")
                        p.classList.add("ms-auto", "me-auto")
                        p.innerHTML = element.strMeal
                        div.appendChild(img)
                        div.appendChild(p)
                        img.addEventListener("click", () => {
                            single_output(element)

                        })
                        output.appendChild(div)

                    });

                }

            });
    }

}

let single_output = (element) => {

    let output = document.getElementById("output")
    output.innerHTML = " "
    div = document.createElement("div")
    div.classList.add("single_output_class")
    div.innerHTML = `
    <img class="single_output_img" src="${element.strMealThumb}">
    <p class="fs-3 fw-bold mb-1 margin_">${element.strMeal}</p>
    <p class="fs-3 fw-bold margin_" >Ingredients</p>
    <ul class="margin_">
        
        <li>${element.strIngredient1}</li>
        <li>${element.strIngredient2}</li>
        <li>${element.strIngredient3}</li>
        <li>${element.strIngredient4}</li>
        <li>${element.strIngredient5}</li>
        <li>${element.strIngredient6}</li>
        <li>${element.strIngredient7}</li>
        <li>${element.strIngredient8}</li>
        <li>${element.strIngredient9}</li>
        <li>${element.strIngredient10}</li>
    </ul>
    
    `
    output.appendChild(div)
}
