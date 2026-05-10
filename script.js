
// 替换成你的 RapidAPI Key
const API_KEY = "你的APIKey";

// 亚洲重点航线
const routes = [

    { from:"MFM", to:"TYO", date:"2026-06-18", normal:1200, route:"澳门 → 东京" },
    { from:"MFM", to:"BKK", date:"2026-06-02", normal:800, route:"澳门 → 曼谷" },

    { from:"HKG", to:"TYO", date:"2026-06-01", normal:1200, route:"香港 → 东京" },
    { from:"HKG", to:"OSA", date:"2026-06-05", normal:1000, route:"香港 → 大阪" },

    { from:"CAN", to:"BKK", date:"2026-05-20", normal:700, route:"广州 → 曼谷" },
    { from:"CAN", to:"SIN", date:"2026-06-08", normal:1200, route:"广州 → 新加坡" },

    { from:"PVG", to:"OSA", date:"2026-05-28", normal:900, route:"上海 → 大阪" },
    { from:"PVG", to:"SEL", date:"2026-06-03", normal:950, route:"上海 → 首尔" }

];

async function searchFlights(){

    const container = document.getElementById("flight-list");

    container.innerHTML = "正在扫描真实价格...";

    let html = "";

    for(const item of routes){

        try{

            const response = await fetch(
                `https://skyscanner89.p.rapidapi.com/flights/one-way/list?origin=${item.from}&destination=${item.to}&departureDate=${item.date}&adults=1&currency=CNY`,
                {
                    method:"GET",
                    headers:{
                        "X-RapidAPI-Key":API_KEY,
                        "X-RapidAPI-Host":"skyscanner89.p.rapidapi.com"
                    }
                }
            );

            const data = await response.json();

            let price = "暂无";
            let airline = "未知";

            if(data?.data?.itineraries?.length){

                const first = data.data.itineraries[0];

                if(first.price){
                    price = first.price.raw;
                }

                if(first.legs?.[0]?.carriers?.marketing?.[0]?.name){
                    airline =
                        first.legs[0].carriers.marketing[0].name;
                }
            }

            const isRealBug =
                price !== "暂无" &&
                price < item.normal * 0.4;

            if(isRealBug){

                html += `
                    <div class="card">

                        <div class="route">
                            ${item.route}
                        </div>

                        <div class="info">
                            日期：${item.date}<br>
                            平台：Skyscanner<br>
                            航司：${airline}<br>
                            正常低价：¥${item.normal}
                        </div>

                        <div class="price">
                            ¥${price}
                        </div>

                        <div class="realbug">
                            🚨 真·Bug票
                        </div>

                    </div>
                `;
            }

        }catch(err){

            console.log(err);
        }
    }

    if(html === ""){

        html = `
            <div class="card">
                当前暂无真实 Bug 票
            </div>
        `;
    }

    container.innerHTML = html;
}

searchFlights();

// 每30分钟扫描一次
setInterval(searchFlights, 1800000);
