function scrollToPrediction() {
    document.getElementById("prediction").scrollIntoView({
        behavior: "smooth"
    });
}


function predictPurchase() {

    const views =
        Number(document.getElementById("views").value);

    const cart =
        Number(document.getElementById("cart").value);

    const purchases =
        Number(document.getElementById("purchases").value);


    if (views < 0 || cart < 0 || purchases < 0) {
        alert("Please enter valid values.");
        return;
    }


    /*
       Temporary frontend prediction.

       Later this function can send the data
       to your Flask ML backend.
    */

    let probability = 0.05;


    if (views >= 5) {
        probability += 0.15;
    }

    if (views >= 10) {
        probability += 0.15;
    }

    if (cart >= 1) {
        probability += 0.25;
    }

    if (cart >= 2) {
        probability += 0.15;
    }

    if (purchases >= 1) {
        probability += 0.20;
    }


    if (probability > 0.95) {
        probability = 0.95;
    }


    const percentage =
        (probability * 100).toFixed(1);


    let prediction;
    let confidence;


    if (probability >= 0.5) {

        prediction = "Purchase Likely 🛒";

        confidence =
            probability >= 0.75
                ? "High"
                : "Medium";

    } else {

        prediction = "Purchase Unlikely";

        confidence =
            probability <= 0.25
                ? "High"
                : "Medium";
    }


    document.getElementById("result")
        .classList.remove("hidden");


    document.getElementById("predictionText")
        .innerText = prediction;


    document.getElementById("probabilityText")
        .innerText =
        "Purchase Probability: " +
        percentage + "%";


    document.getElementById("confidenceText")
        .innerText = confidence;
}