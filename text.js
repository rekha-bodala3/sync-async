function makeAjaxCall(country)
{
    let xhr=new XMLHttpRequest();
    xhr.open('GET',`https://restcountries.com/v3.1/name/${country}`,true);
    xhr.send();
    return xhr;
}

function displayCountry(country)
{
    console.log(country);
    let htmlCode=`<div class="col-md-4">
    <div class="card">
    <div class="card-header">
    <img src="${country.flags.png}" alt="" class="img-fluid">
    </div>
    <div class="card-body text-center">
    <h5>${country.name.common}</h5>
    <h2>${country.capital[0]}</h2>
    <h3>${(country.population/1000000).toFixed(2)} M </h3>
    </div>
    </div>
    </div>`;

    let dataEle=document.getElementById('data-ele');
    dataEle.insertAdjacentHTML('beforeend',htmlCode);
}

function getData()
{
    let req1=makeAjaxCall('bharat');
    req1.addEventListener('load',function()
    {
        let serverData=JSON.parse(req1.responseText);
        let data=serverData[0];
        displayCountry(data);


        let req2=makeAjaxCall('usa');
        req2.addEventListener('load',function()
        {
            let serverData=JSON.parse(req2.responseText);
            let data=serverData[0];
            displayCountry(data);



            let req3=makeAjaxCall('Russia');
            req3.addEventListener('load',function()
            {
                let serverData=JSON.parse(req3.responseText);
                let data=serverData[0];
                displayCountry(data);
            } )
        } )
    });
}
getData();