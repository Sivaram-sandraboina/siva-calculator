async function calculate(){

    let num1 =
        document.getElementById("num1").value;

    let num2 =
        document.getElementById("num2").value;

    let operation =
        document.getElementById("operation").value;

    let response = await fetch(
      `/calculator/${operation}?a=${num1}&b=${num2}`
    );

    let result = await response.text();

    document.getElementById("result").innerHTML =
      "Result : " + result;
}